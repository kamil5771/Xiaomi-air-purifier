/* Mi Air Purifier 3H SVG Card v1.2.5 */
const DEFAULT_CONFIG = {"type":"picture-elements","image":"__SVG_ASSET__","elements":[{"type":"state-icon","entity":"fan.zhimi_de_407512436_mb3_s_2_air_purifier","icon":"mdi:power-standby","title":"Zasilanie","tap_action":{"action":"call-service","service":"fan.toggle","service_data":{"entity_id":"fan.zhimi_de_407512436_mb3_s_2_air_purifier"},"confirmation":{"text":"Czy na pewno chcesz zmienić stan oczyszczacza?"}},"hold_action":{"action":"more-info"},"style":{"top":"5%","left":"9%","transform":"translate(-50%, 0)","z-index":20,"--paper-item-icon-color":"rgb(255,128,0)","--paper-item-icon-active-color":"rgb(38,198,218)","--state-icon-color":"rgb(255,128,0)","--state-icon-active-color":"rgb(38,198,218)","--mdc-icon-size":"80px"}},{"type":"state-icon","entity":"switch.zhimi_de_407512436_mb3_physical_controls_locked_p_7_1","icon":"mdi:lock-outline","title":"Blokada rodzicielska","tap_action":{"action":"toggle","confirmation":{"text":"Czy na pewno chcesz zmienić blokadę rodzicielską?"}},"hold_action":{"action":"more-info"},"style":{"top":"1%","left":"26%","transform":"translate(-50%, 0)","z-index":20,"--paper-item-icon-color":"rgb(128,128,128)","--paper-item-icon-active-color":"rgb(255,128,0)","--state-icon-color":"rgb(128,128,128)","--state-icon-active-color":"rgb(255,128,0)"}},{"type":"state-icon","entity":"fan.zhimi_de_407512436_mb3_s_2_air_purifier","icon":"mdi:dots-vertical","title":"Więcej informacji","tap_action":{"action":"more-info"},"style":{"top":"1%","left":"36%","transform":"translate(-50%, 0)","z-index":20,"--paper-item-icon-color":"rgb(128,128,128)","--paper-item-icon-active-color":"rgb(128,128,128)","--state-icon-color":"rgb(128,128,128)","--state-icon-active-color":"rgb(128,128,128)"}},{"type":"state-icon","entity":"input_boolean.sterowanie_z_aplikacji","icon":"mdi:account","title":"Sterowanie z aplikacji","tap_action":{"action":"call-service","service":"input_boolean.toggle","service_data":{"entity_id":"input_boolean.sterowanie_z_aplikacji"}},"hold_action":{"action":"more-info"},"style":{"top":"15%","left":"26%","transform":"translate(-50%, 0)","z-index":20,"--paper-item-icon-color":"rgb(192,192,192)","--paper-item-icon-active-color":"rgb(255,128,0)","--state-icon-color":"rgb(192,192,192)","--state-icon-active-color":"rgb(255,128,0)"}},{"type":"state-icon","entity":"input_select.oczyszczacz_jasnosc_led","icon":"mdi:brightness-6","title":"Jasność LED","tap_action":{"action":"call-service","service":"script.led_brightness"},"hold_action":{"action":"more-info"},"style":{"top":"15%","left":"36%","transform":"translate(-50%, 0)","z-index":20,"--paper-item-icon-color":"rgb(128,128,128)","--paper-item-icon-active-color":"rgb(255,128,0)","--state-icon-color":"rgb(128,128,128)","--state-icon-active-color":"rgb(255,128,0)"}},{"type":"state-icon","entity":"switch.zhimi_de_407512436_mb3_alarm_p_5_1","icon":"mdi:volume-high","title":"Dźwięki","tap_action":{"action":"toggle"},"hold_action":{"action":"more-info"},"style":{"top":"29%","left":"36%","transform":"translate(-50%, 0)","z-index":20,"--paper-item-icon-color":"rgb(128,128,128)","--paper-item-icon-active-color":"rgb(255,128,0)","--state-icon-color":"rgb(128,128,128)","--state-icon-active-color":"rgb(255,128,0)"}},{"type":"state-icon","entity":"binary_sensor.purifier_mode_auto_2","icon":"mdi:autorenew","title":"Auto","tap_action":{"action":"call-service","service":"fan.set_preset_mode","service_data":{"entity_id":"fan.zhimi_de_407512436_mb3_s_2_air_purifier","preset_mode":"Auto"}},"style":{"top":"50%","left":"6%","transform":"translate(-50%, 0)","z-index":20,"--paper-item-icon-color":"rgb(192,192,192)","--paper-item-icon-active-color":"rgb(255,128,0)","--state-icon-color":"rgb(192,192,192)","--state-icon-active-color":"rgb(255,128,0)"}},{"type":"state-icon","entity":"binary_sensor.purifier_mode_silent_2","icon":"mdi:power-sleep","title":"Night","tap_action":{"action":"call-service","service":"fan.set_preset_mode","service_data":{"entity_id":"fan.zhimi_de_407512436_mb3_s_2_air_purifier","preset_mode":"Night"}},"style":{"top":"50%","left":"16%","transform":"translate(-50%, 0)","z-index":20,"--paper-item-icon-color":"rgb(192,192,192)","--paper-item-icon-active-color":"rgb(255,128,0)","--state-icon-color":"rgb(192,192,192)","--state-icon-active-color":"rgb(255,128,0)"}},{"type":"state-icon","entity":"binary_sensor.oczyszczacz_tryb_fan","icon":"mdi:fan","title":"Fan","tap_action":{"action":"call-service","service":"script.purifier_manual_fan"},"style":{"top":"50%","left":"26%","transform":"translate(-50%, 0)","z-index":20,"--paper-item-icon-color":"rgb(192,192,192)","--paper-item-icon-active-color":"rgb(255,128,0)","--state-icon-color":"rgb(192,192,192)","--state-icon-active-color":"rgb(255,128,0)"}},{"type":"state-icon","entity":"binary_sensor.oczyszczacz_tryb_favorite","icon":"mdi:heart","title":"Favorite","tap_action":{"action":"call-service","service":"script.purifier_manual_favorite"},"style":{"top":"50%","left":"36%","transform":"translate(-50%, 0)","z-index":20,"--paper-item-icon-color":"rgb(192,192,192)","--paper-item-icon-active-color":"rgb(255,128,0)","--state-icon-color":"rgb(192,192,192)","--state-icon-active-color":"rgb(255,128,0)"}},{"type":"conditional","conditions":[{"entity":"binary_sensor.oczyszczacz_tryb_fan","state":"on"}],"elements":[{"type":"state-icon","entity":"binary_sensor.purifier_fan1_2","icon":"mdi:fan-speed-1","title":"Poziom wentylatora 1","tap_action":{"action":"call-service","service":"fan.set_percentage","service_data":{"entity_id":"fan.zhimi_de_407512436_mb3_s_2_air_purifier","percentage":33}},"style":{"top":"64%","left":"11%","transform":"translate(-50%, 0)","z-index":20,"--paper-item-icon-color":"rgb(192,192,192)","--paper-item-icon-active-color":"rgb(255,128,0)","--state-icon-color":"rgb(192,192,192)","--state-icon-active-color":"rgb(255,128,0)"}},{"type":"state-icon","entity":"binary_sensor.purifier_fan_2_2","icon":"mdi:fan-speed-2","title":"Poziom wentylatora 2","tap_action":{"action":"call-service","service":"fan.set_percentage","service_data":{"entity_id":"fan.zhimi_de_407512436_mb3_s_2_air_purifier","percentage":66}},"style":{"top":"64%","left":"21%","transform":"translate(-50%, 0)","z-index":20,"--paper-item-icon-color":"rgb(192,192,192)","--paper-item-icon-active-color":"rgb(255,128,0)","--state-icon-color":"rgb(192,192,192)","--state-icon-active-color":"rgb(255,128,0)"}},{"type":"state-icon","entity":"binary_sensor.purifier_fan_3_2","icon":"mdi:fan-speed-3","title":"Poziom wentylatora 3","tap_action":{"action":"call-service","service":"fan.set_percentage","service_data":{"entity_id":"fan.zhimi_de_407512436_mb3_s_2_air_purifier","percentage":100}},"style":{"top":"64%","left":"31%","transform":"translate(-50%, 0)","z-index":20,"--paper-item-icon-color":"rgb(192,192,192)","--paper-item-icon-active-color":"rgb(255,128,0)","--state-icon-color":"rgb(192,192,192)","--state-icon-active-color":"rgb(255,128,0)"}}]},{"type":"conditional","conditions":[{"entity":"binary_sensor.oczyszczacz_tryb_favorite","state":"on"}],"elements":[{"type":"icon","icon":"mdi:minus","title":"Zmniejsz poziom Favorite","tap_action":{"action":"call-service","service":"script.favorite_down"},"style":{"top":"70%","left":"16%","min-width":"60px","min-height":"40px","transform":"translate(-50%, 0)","z-index":20,"color":"rgb(192,192,192)"}},{"type":"state-label","entity":"input_number.oczyszczacz_poziom_favorite","title":"Poziom Favorite","tap_action":{"action":"more-info"},"style":{"top":"68%","left":"21%","min-width":"40px","min-height":"40px","text-align":"center","font-size":"200%","transform":"translate(-50%, 0)","z-index":20,"color":"rgb(255,128,0)"}},{"type":"icon","icon":"mdi:plus","title":"Zwiększ poziom Favorite","tap_action":{"action":"call-service","service":"script.favorite_up"},"style":{"top":"70%","left":"30%","min-width":"40px","min-height":"40px","transform":"translate(-50%, 0)","z-index":20,"color":"rgb(192,192,192)"}},{"type":"state-label","entity":"input_select.mi_air_purifier_3_3h_coverage","title":"Powierzchnia","tap_action":{"action":"more-info"},"style":{"top":"78%","left":"22%","min-width":"40px","min-height":"40px","text-align":"center","font-size":"100%","transform":"translate(-50%, 0)","z-index":20,"color":"rgb(255,128,0)"}}]},{"type":"conditional","conditions":[{"entity":"fan.zhimi_de_407512436_mb3_s_2_air_purifier","state":"on"}],"elements":[{"type":"state-label","entity":"sensor.pm2_5_mieszkanie","title":"PM2.5","tap_action":{"action":"more-info"},"style":{"top":"19%","left":"68.5%","min-width":"40px","min-height":"40px","text-align":"center","font-size":"150%","transform":"translate(-50%, 0)","z-index":20,"color":"rgb(255,255,255)"}},{"type":"state-label","entity":"sensor.zhimi_de_407512436_mb3_temperature_p_3_8","title":"Temperatura","tap_action":{"action":"more-info"},"style":{"top":"32%","left":"64%","min-width":"40px","min-height":"40px","text-align":"center","font-size":"75%","transform":"translate(-50%, 0)","z-index":20,"color":"rgb(255,255,255)"}},{"type":"state-label","entity":"sensor.zhimi_de_407512436_mb3_relative_humidity_p_3_7","title":"Wilgotność","tap_action":{"action":"more-info"},"style":{"top":"32%","left":"71%","min-width":"40px","min-height":"40px","text-align":"center","font-size":"75%","transform":"translate(-50%, 0)","z-index":20,"color":"rgb(255,255,255)"}}]},{"type":"conditional","conditions":[{"entity":"fan.zhimi_de_407512436_mb3_s_2_air_purifier","state":"off"}],"elements":[{"type":"state-label","entity":"sensor.zhimi_de_407512436_mb3_pm2_5_density_p_3_6","title":"PM2.5","tap_action":{"action":"more-info"},"style":{"top":"19%","left":"68.5%","min-width":"40px","min-height":"40px","text-align":"center","font-size":"150%","transform":"translate(-50%, 0)","z-index":20,"color":"rgb(128,128,128)"}},{"type":"state-label","entity":"sensor.zhimi_de_407512436_mb3_temperature_p_3_8","title":"Temperatura","tap_action":{"action":"more-info"},"style":{"top":"32%","left":"64%","min-width":"40px","min-height":"40px","text-align":"center","font-size":"75%","transform":"translate(-50%, 0)","z-index":20,"color":"rgb(128,128,128)"}},{"type":"state-label","entity":"sensor.zhimi_de_407512436_mb3_relative_humidity_p_3_7","title":"Wilgotność","tap_action":{"action":"more-info"},"style":{"top":"32%","left":"71%","min-width":"40px","min-height":"40px","text-align":"center","font-size":"75%","transform":"translate(-50%, 0)","z-index":20,"color":"rgb(128,128,128)"}}]},{"type":"state-label","entity":"sensor.zhimi_de_407512436_mb3_filter_life_level_p_4_3","title":"Pozostała żywotność filtra","tap_action":{"action":"more-info"},"style":{"top":"10%","left":"92%","min-width":"40px","min-height":"40px","text-align":"center","font-size":"100%","color":"rgb(128,128,128)","z-index":20}},{"type":"state-label","entity":"sensor.zhimi_de_407512436_mb3_motor_speed_p_10_8","title":"Prędkość silnika","tap_action":{"action":"more-info"},"style":{"top":"60%","left":"90%","min-width":"40px","min-height":"40px","text-align":"center","font-size":"80%","color":"rgb(128,128,128)","z-index":20}}]};
const ASSET_URL = new URL('./mi_air_purifier_3h.svg?v=1.2.5', import.meta.url).href;
class MiAirPurifier3HCard extends HTMLElement {
  setConfig(config) {
    if (!config || typeof config !== 'object') throw new Error('Invalid card configuration');
    this._config = config;
    this._render();
  }
  set hass(value) {
    this._hass = value;
    if (this._inner) this._inner.hass = value;
  }
  static getConfigElement() { return document.createElement('mi-air-purifier-3h-card-editor'); }
  static getStubConfig() { return { type: 'custom:mi-air-purifier-3h-card' }; }
  getCardSize() { return 5; }
  async _render() {
    const version = this._renderVersion = (this._renderVersion || 0) + 1;
    const userConfig = this._config;
    const card = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
    card.image = ASSET_URL;
    if (userConfig.entities && typeof userConfig.entities === 'object') {
      const replace = (obj) => {
        if (Array.isArray(obj)) { obj.forEach(replace); return; }
        if (!obj || typeof obj !== 'object') return;
        for (const [key, val] of Object.entries(obj)) {
          if (typeof val === 'string' && (key === 'entity' || key === 'entity_id' || key === 'service')) {
            obj[key] = userConfig.entities[val] || val;
          } else replace(val);
        }
      };
      replace(card.elements);
    }
    try {
      // Home Assistant loads Lovelace card implementations lazily.
      // createCardElement resolves the proper implementation and initializes it.
      const helpers = await window.loadCardHelpers();
      const inner = helpers.createCardElement(card);
      if (version !== this._renderVersion) return;
      this._inner = inner;
      this.replaceChildren(inner);
      if (this._hass) inner.hass = this._hass;
      const styleCard = async () => {
        if (inner.updateComplete) await inner.updateComplete;
        const sr = inner.shadowRoot;
        if (!sr || sr.querySelector('style[data-mi3h]')) return;
        const st = document.createElement('style');
        st.setAttribute('data-mi3h', '');
        st.textContent = 'ha-card{border-radius:18px;overflow:hidden;border:1px solid rgba(38,198,218,0.24);background:rgb(24,25,26);box-shadow:none;}';
        sr.appendChild(st);
      };
      styleCard();
    } catch (error) {
      if (version !== this._renderVersion) return;
      this.replaceChildren(document.createTextNode('Mi Air Purifier 3H: ' + error.message));
      console.error('Mi Air Purifier 3H card initialization failed', error);
    }
  }
}

// Lovelace visual editor: changes are persisted through config-changed events.
const ENTITY_FIELDS = [
  ['fan.zhimi_de_407512436_mb3_s_2_air_purifier','Oczyszczacz (fan)'],
  ['sensor.pm2_5_mieszkanie','PM2.5 podczas pracy'],
  ['sensor.zhimi_de_407512436_mb3_pm2_5_density_p_3_6','PM2.5 po wyłączeniu'],
  ['sensor.zhimi_de_407512436_mb3_temperature_p_3_8','Temperatura'],
  ['sensor.zhimi_de_407512436_mb3_relative_humidity_p_3_7','Wilgotność'],
  ['sensor.zhimi_de_407512436_mb3_filter_life_level_p_4_3','Żywotność filtra'],
  ['sensor.zhimi_de_407512436_mb3_motor_speed_p_10_8','Prędkość silnika'],
  ['switch.zhimi_de_407512436_mb3_physical_controls_locked_p_7_1','Blokada rodzicielska'],
  ['switch.zhimi_de_407512436_mb3_alarm_p_5_1','Dźwięki'],
  ['input_boolean.sterowanie_z_aplikacji','Sterowanie z aplikacji'],
  ['input_select.oczyszczacz_jasnosc_led','Jasność LED'],
  ['binary_sensor.purifier_mode_auto_2','Wskaźnik Auto'],
  ['binary_sensor.purifier_mode_silent_2','Wskaźnik Night'],
  ['binary_sensor.oczyszczacz_tryb_fan','Wskaźnik Fan'],
  ['binary_sensor.oczyszczacz_tryb_favorite','Wskaźnik Favorite'],
  ['binary_sensor.purifier_fan1_2','Wskaźnik wentylatora 1'],
  ['binary_sensor.purifier_fan_2_2','Wskaźnik wentylatora 2'],
  ['binary_sensor.purifier_fan_3_2','Wskaźnik wentylatora 3'],
  ['input_number.oczyszczacz_poziom_favorite','Poziom Favorite'],
  ['input_select.mi_air_purifier_3_3h_coverage','Powierzchnia Favorite']
];
const SCRIPT_FIELDS = [
  ['script.led_brightness','Zmiana jasności LED'],
  ['script.purifier_manual_favorite','Tryb Favorite'],
  ['script.purifier_manual_fan','Tryb Fan'],
  ['script.favorite_down','Favorite: minus'],
  ['script.favorite_up','Favorite: plus']
];
class MiAirPurifier3HCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = JSON.parse(JSON.stringify(config || {}));
    this._render();
  }
  set hass(hass) {
    this._hass = hass;
    for (const picker of this.querySelectorAll('ha-entity-picker')) picker.hass = hass;
  }
  _render() {
    this.replaceChildren();
    const style = document.createElement('style');
    style.textContent = `
      .editor { display:grid; gap:14px; padding:8px 0; color:var(--primary-text-color); }
      .group { display:grid; gap:12px; }
      h3 { margin:8px 0 0; font-size:16px; }
      p { margin:0; color:var(--secondary-text-color); font-size:13px; }
      label { display:grid; gap:5px; font-size:13px; }
      ha-entity-picker, input { width:100%; box-sizing:border-box; }
      input { padding:12px; border:1px solid var(--divider-color,#777); border-radius:8px;
        background:var(--card-background-color,#222); color:var(--primary-text-color,#fff); }
      input:focus-visible { outline:2px solid var(--primary-color,#26c6da); }
      details { border:1px solid var(--divider-color,#555); border-radius:10px; padding:12px; }
      summary { cursor:pointer; font-weight:600; }
    `;
    const container = document.createElement('div');
    container.className = 'editor';
    const intro = document.createElement('p');
    intro.textContent = 'Przypisz encje i skrypty. Niezmienione pola używają oryginalnych identyfikatorów.';
    container.append(intro);
    const group = (heading, fields, picker) => {
      const details = document.createElement('details');
      details.open = heading === 'Urządzenie i pomiary';
      const summary = document.createElement('summary');
      summary.textContent = heading;
      details.append(summary);
      const body = document.createElement('div');
      body.className = 'group';
      body.style.marginTop = '14px';
      for (const [key, labelText] of fields) {
        const label = document.createElement('label');
        const text = document.createElement('span');
        text.textContent = labelText;
        label.append(text);
        const value = this._config.entities?.[key] || key;
        if (picker) {
          const input = document.createElement('ha-entity-picker');
          input.hass = this._hass;
          input.value = value;
          input.setAttribute('allow-custom-entity', '');
          input.addEventListener('value-changed', ev => {
            if (ev.detail && typeof ev.detail.value === 'string') this._change(key, ev.detail.value);
          });
          label.append(input);
        } else {
          const input = document.createElement('input');
          input.type = 'text';
          input.value = value;
          input.setAttribute('aria-label', labelText);
          input.addEventListener('change', () => this._change(key, input.value.trim()));
          label.append(input);
        }
        body.append(label);
      }
      details.append(body);
      container.append(details);
    };
    group('Urządzenie i pomiary', ENTITY_FIELDS.slice(0,7), true);
    group('Przełączniki, tryby i pomocnicze encje', ENTITY_FIELDS.slice(7), true);
    group('Skrypty', SCRIPT_FIELDS, false);
    this.append(style,container);
  }
  _change(original, updated) {
    const config = JSON.parse(JSON.stringify(this._config));
    const entities = { ...(config.entities || {}) };
    if (!updated || updated === original) delete entities[original];
    else entities[original] = updated;
    if (Object.keys(entities).length) config.entities = entities;
    else delete config.entities;
    this._config = config;
    this.dispatchEvent(new CustomEvent('config-changed', { detail: { config }, bubbles:true, composed:true }));
  }
}
if (!customElements.get('mi-air-purifier-3h-card-editor')) {
  customElements.define('mi-air-purifier-3h-card-editor', MiAirPurifier3HCardEditor);
}

if (!customElements.get('mi-air-purifier-3h-card')) customElements.define('mi-air-purifier-3h-card', MiAirPurifier3HCard);
window.customCards = window.customCards || [];
if (!window.customCards.some(card => card.type === 'mi-air-purifier-3h-card')) {
  window.customCards.push({type:'mi-air-purifier-3h-card',name:'Mi Air Purifier 3H SVG',description:'Vector SVG air purifier dashboard'});
}
