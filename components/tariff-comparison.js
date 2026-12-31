class TariffComparison extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._offers = [];
    this._invalidCount = 0;
  }

  connectedCallback() {
    if (this._ready) return;
    this._ready = true;
    const dataNode = this.querySelector('script[type="application/json"]');
    if (dataNode) {
      try {
        const raw = JSON.parse(dataNode.textContent || "[]");
        this.setOffers(raw);
      } catch {
        this._invalidCount += 1;
      }
    }
    this.render();
  }

  set offers(value) {
    this.setOffers(value);
    if (this._ready) this.render();
  }

  get offers() {
    return this._offers.slice();
  }

  setOffers(value) {
    if (!Array.isArray(value)) {
      this._offers = [];
      this._invalidCount += 1;
      return;
    }
    const accepted = [];
    let invalid = 0;
    for (const item of value) {
      if (this.isValidOffer(item)) accepted.push({ ...item });
      else invalid += 1;
    }
    this._offers = accepted;
    this._invalidCount = invalid;
  }

  isValidOffer(item) {
    if (!item || typeof item !== "object") return false;
    const requiredText = ["provider", "technology", "sourceDate", "sourceUrl"];
    if (!requiredText.every(key => typeof item[key] === "string" && item[key].trim())) return false;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(item.sourceDate)) return false;
    const date = new Date(item.sourceDate + "T00:00:00Z");
    if (Number.isNaN(date.getTime()) || date.toISOString().slice(0,10) !== item.sourceDate) return false;
    const requiredNumbers = ["monthlyPrice", "setupFee", "contractMonths"];
    if (!requiredNumbers.every(key => Number.isFinite(item[key]) && item[key] >= 0)) return false;
    if (item.downloadMbps !== null && item.downloadMbps !== undefined && (!Number.isFinite(item.downloadMbps) || item.downloadMbps < 0)) return false;
    if (item.uploadMbps !== null && item.uploadMbps !== undefined && (!Number.isFinite(item.uploadMbps) || item.uploadMbps < 0)) return false;
    const hasPromoPrice = item.promoMonthlyPrice !== null && item.promoMonthlyPrice !== undefined;
    const hasPromoMonths = item.promoMonths !== null && item.promoMonths !== undefined;
    if (hasPromoPrice !== hasPromoMonths) return false;
    if (hasPromoPrice && (!Number.isFinite(item.promoMonthlyPrice) || item.promoMonthlyPrice < 0 || !Number.isInteger(item.promoMonths) || item.promoMonths < 1)) return false;
    if (!this.isHttps(item.sourceUrl)) return false;
    if (item.affiliateUrl && !this.isHttps(item.affiliateUrl)) return false;
    if (item.affiliateUrl && item.sponsored !== true) return false;
    if (item.sponsored !== undefined && typeof item.sponsored !== "boolean") return false;
    if (item.available !== undefined && item.available !== null && typeof item.available !== "boolean") return false;
    return true;
  }

  isHttps(value) {
    try { return new URL(value).protocol === "https:"; }
    catch { return false; }
  }

  money(value) {
    return new Intl.NumberFormat("tr-TR", { style: "currency", currency: "EUR" }).format(value);
  }

  cell(row, value) {
    const td = document.createElement("td");
    td.textContent = value === null || value === undefined || value === "" ? "—" : String(value);
    row.append(td);
    return td;
  }

  link(parent, href, label, rel = "noopener noreferrer") {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = label;
    a.target = "_blank";
    a.rel = rel;
    parent.append(a);
  }

  render() {
    const style = document.createElement("style");
    style.textContent = `
       :host{display:block;min-width:0;max-width:100%;color:#142B3A;font:inherit}
      *{box-sizing:border-box}
      .filters{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.75rem;margin:0 0 1rem}
      label{display:block;font-size:.88rem;font-weight:700;margin-bottom:.25rem}
      input,select{width:100%;min-height:44px;padding:.55rem .65rem;border:1px solid #9AABB4;border-radius:8px;background:#fff;color:#142B3A;font:inherit}
      input:focus-visible,select:focus-visible,a:focus-visible,.table-wrap:focus-visible{outline:3px solid #9A5A00;outline-offset:2px}
      .status{font-size:.9rem;color:#4B6472;margin:.5rem 0}
      .table-wrap{display:block;width:100%;min-width:0;max-width:100%;overflow-x:auto;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;border:1px solid #DCE5E9;border-radius:10px;background:#fff}
      table{border-collapse:collapse;width:100%;min-width:850px}
      th,td{padding:.7rem .75rem;border-bottom:1px solid #DCE5E9;text-align:left;vertical-align:top}
      th{background:#F1F5F6;font-size:.85rem;white-space:nowrap}
      td{font-size:.9rem}
      tbody tr:last-child td{border-bottom:0}
      .ad{display:inline-block;margin-left:.35rem;padding:.1rem .4rem;border-radius:4px;background:#FFF0D7;color:#68460F;font-size:.72rem;font-weight:800;white-space:nowrap}
      .empty{padding:1.2rem;border:1px dashed #9AABB4;border-radius:10px;background:#fff;color:#4B6472}
      .warning{color:#A12B2B}
      .price{font-weight:800;white-space:nowrap}
      @media(max-width:680px){.filters{grid-template-columns:1fr}}
    `;
    const root = document.createElement("div");
    const filters = document.createElement("div");
    filters.className = "filters";
    const searchWrap = document.createElement("div");
    const searchLabel = document.createElement("label");
    searchLabel.textContent = "Sağlayıcı veya teknoloji ara";
    const search = document.createElement("input");
    search.type = "search";
    search.placeholder = "Örn. DSL, Glasfaser";
    searchLabel.htmlFor = "offer-search";
    search.id = "offer-search";
    searchWrap.append(searchLabel, search);
    const technologyWrap = document.createElement("div");
    const technologyLabel = document.createElement("label");
    technologyLabel.textContent = "Teknoloji / kategori";
    const technology = document.createElement("select");
    technology.id = "offer-technology";
    technologyLabel.htmlFor = technology.id;
    technology.setAttribute("aria-label", "Teknoloji veya kategori filtresi");
    const allOption = document.createElement("option");
    allOption.value = "";
    allOption.textContent = "Tümü";
    technology.append(allOption);
    [...new Set(this._offers.map(item => item.technology))].sort().forEach(value => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      technology.append(option);
    });
    technologyWrap.append(technologyLabel, technology);
    const priceWrap = document.createElement("div");
    const priceLabel = document.createElement("label");
    priceLabel.textContent = "Normal fiyat üst sınırı (€)";
    const maxPrice = document.createElement("input");
    maxPrice.id = "offer-max-price";
    priceLabel.htmlFor = maxPrice.id;
    maxPrice.type = "number";
    maxPrice.min = "0";
    maxPrice.step = "any";
    maxPrice.inputMode = "decimal";
    priceWrap.append(priceLabel,maxPrice);
    const sortWrap = document.createElement("div");
    const sortLabel = document.createElement("label");
    sortLabel.textContent = "Sırala";
    const sort = document.createElement("select");
    sort.id = "offer-sort";
    sortLabel.htmlFor = sort.id;
    sort.setAttribute("aria-label", "Teklifleri sıralama");
    [["provider","Sağlayıcı adı"],["monthlyPrice","Normal aylık fiyat (artan)"],["downloadMbps","Download hızı (azalan)"],["contractMonths","Minimum süre (artan)"]].forEach(([value,label]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      sort.append(option);
    });
    sortWrap.append(sortLabel, sort);
    filters.append(searchWrap, technologyWrap, priceWrap, sortWrap);

    const status = document.createElement("p");
    status.className = "status";
    status.setAttribute("role","status");
    status.setAttribute("aria-live","polite");
    const tableWrap = document.createElement("div");
    tableWrap.className = "table-wrap";
    tableWrap.setAttribute("role", "region");
    tableWrap.setAttribute("aria-label", "Yatay kaydırılabilir tarife karşılaştırma tablosu");
    tableWrap.tabIndex = 0;
    const table = document.createElement("table");
    const thead = document.createElement("thead");
    const header = document.createElement("tr");
    ["Sağlayıcı","Teknoloji","Download / Upload","Normal fiyat","Kampanya","Kurulum","Minimum süre","Uygunluk","Kaynak tarihi","Bağlantı"].forEach(label => {
      const th = document.createElement("th");
      th.scope = "col";
      th.textContent = label;
      header.append(th);
    });
    thead.append(header);
    const tbody = document.createElement("tbody");
    table.append(thead,tbody);
    tableWrap.append(table);
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.hidden = true;
    root.append(filters,status,tableWrap,empty);
    this.shadowRoot.replaceChildren(style,root);

    const update = () => {
      const term = search.value.trim().toLocaleLowerCase("tr");
      const tech = technology.value;
      const maxPriceValue = maxPrice.value.trim() === "" ? null : Number(maxPrice.value);
      const sortKey = sort.value;
      const filtered = this._offers.filter(item => {
        const matchesText = (item.provider + " " + item.technology).toLocaleLowerCase("tr").includes(term);
        const matchesPrice = maxPriceValue === null || (Number.isFinite(maxPriceValue) && item.monthlyPrice <= maxPriceValue);
        return matchesText && (!tech || item.technology === tech) && matchesPrice;
      });
      filtered.sort((a,b) => {
        if (sortKey === "provider") return a.provider.localeCompare(b.provider,"tr");
        if (sortKey === "monthlyPrice") return a.monthlyPrice - b.monthlyPrice;
        if (sortKey === "downloadMbps") return (b.downloadMbps ?? -1) - (a.downloadMbps ?? -1);
        return a.contractMonths - b.contractMonths;
      });
      tbody.replaceChildren();
      filtered.forEach(item => {
        const row = document.createElement("tr");
        const providerCell = document.createElement("td");
        const providerText = document.createElement("strong");
        providerText.textContent = item.provider;
        providerCell.append(providerText);
        if (item.sponsored === true) {
          const badge = document.createElement("span");
          badge.className = "ad";
          badge.textContent = "Werbung";
          providerCell.append(badge);
        }
        row.append(providerCell);
        this.cell(row,item.technology);
        this.cell(row,item.downloadMbps === null || item.downloadMbps === undefined ? "—" : item.downloadMbps + " / " + (item.uploadMbps ?? "—") + " Mbit/s");
        const priceCell = this.cell(row,this.money(item.monthlyPrice));
        priceCell.classList.add("price");
        this.cell(row,item.promoMonthlyPrice === null || item.promoMonthlyPrice === undefined ? "—" : this.money(item.promoMonthlyPrice) + " · " + item.promoMonths + " ay");
        this.cell(row,this.money(item.setupFee));
        this.cell(row,item.contractMonths + " ay");
        this.cell(row,item.available === true ? "Adres için doğrulandı" : item.available === false ? "Bu adreste yok" : "Adres kontrolü gerekli");
        this.cell(row,item.sourceDate);
        const linkCell = document.createElement("td");
        if (item.affiliateUrl) this.link(linkCell,item.affiliateUrl,"Teklifi gör","sponsored nofollow noopener noreferrer");
        const source = document.createElement("div");
        this.link(source,item.sourceUrl,"Resmi kaynak");
        linkCell.append(source);
        row.append(linkCell);
        tbody.append(row);
      });
      status.textContent = filtered.length + " teklif gösteriliyor." + (this._invalidCount ? " " + this._invalidCount + " geçersiz veri satırı dışarıda bırakıldı." : "");
      status.classList.toggle("warning",this._invalidCount > 0);
      empty.hidden = filtered.length > 0;
      tableWrap.hidden = filtered.length === 0;
      empty.textContent = this._offers.length === 0
        ? "Henüz kaynakla doğrulanmış teklif eklenmedi. Gerçek fiyat ve koşullar doğrulanmadan örnek teklif gösterilmez."
        : "Filtrelerinize uygun teklif bulunamadı.";
    };
    search.addEventListener("input",update);
    technology.addEventListener("change",update);
    sort.addEventListener("change",update);
    maxPrice.addEventListener("input",update);
    update();
  }
}

if (!customElements.get("tariff-comparison")) {
  customElements.define("tariff-comparison", TariffComparison);
}
