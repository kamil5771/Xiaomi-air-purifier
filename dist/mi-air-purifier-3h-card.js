/* Mi Air Purifier 3H SVG Card v1.1.1 */
const DEFAULT_CONFIG = {"type":"picture-elements","image":"__SVG_ASSET__","elements":[{"type":"state-icon","entity":"fan.zhimi_de_407512436_mb3_s_2_air_purifier","icon":"mdi:power-standby","title":"Zasilanie","tap_action":{"action":"call-service","service":"fan.toggle","service_data":{"entity_id":"fan.zhimi_de_407512436_mb3_s_2_air_purifier"},"confirmation":{"text":"Czy na pewno chcesz zmienić stan oczyszczacza?"}},"hold_action":{"action":"more-info"},"style":{"top":"9%","left":"9%","--mdc-icon-size":"58px","--paper-item-icon-color":"#ff9800","--paper-item-icon-active-color":"#26c6da","filter":"drop-shadow(0 0 5px rgba(38,198,218,.35))"}},{"type":"state-icon","entity":"switch.zhimi_de_407512436_mb3_physical_controls_locked_p_7_1","icon":"mdi:lock-outline","title":"Blokada rodzicielska","tap_action":{"action":"toggle","confirmation":{"text":"Czy na pewno chcesz zmienić blokadę rodzicielską?"}},"hold_action":{"action":"more-info"},"style":{"top":"9%","left":"29%","--paper-item-icon-color":"#78838d","--paper-item-icon-active-color":"#ff9800"}},{"type":"state-icon","entity":"fan.zhimi_de_407512436_mb3_s_2_air_purifier","icon":"mdi:dots-vertical","title":"Więcej informacji","tap_action":{"action":"more-info"},"style":{"top":"9%","left":"39%","--paper-item-icon-color":"#78838d","--paper-item-icon-active-color":"#78838d"}},{"type":"state-icon","entity":"input_boolean.sterowanie_z_aplikacji","icon":"mdi:account","title":"Sterowanie z aplikacji","tap_action":{"action":"call-service","service":"input_boolean.toggle","service_data":{"entity_id":"input_boolean.sterowanie_z_aplikacji"}},"hold_action":{"action":"more-info"},"style":{"top":"23%","left":"29%","--paper-item-icon-color":"#78838d","--paper-item-icon-active-color":"#ff9800"}},{"type":"state-icon","entity":"input_select.oczyszczacz_jasnosc_led","icon":"mdi:brightness-6","title":"Jasność LED","tap_action":{"action":"call-service","service":"script.led_brightness"},"hold_action":{"action":"more-info"},"style":{"top":"23%","left":"39%","--paper-item-icon-color":"#78838d","--paper-item-icon-active-color":"#ff9800"}},{"type":"state-icon","entity":"switch.zhimi_de_407512436_mb3_alarm_p_5_1","icon":"mdi:volume-high","title":"Dźwięki","tap_action":{"action":"toggle"},"hold_action":{"action":"more-info"},"style":{"top":"37%","left":"39%","--paper-item-icon-color":"#78838d","--paper-item-icon-active-color":"#ff9800"}},{"type":"state-icon","entity":"binary_sensor.purifier_mode_auto_2","icon":"mdi:autorenew","title":"Auto","tap_action":{"action":"call-service","service":"fan.set_preset_mode","service_data":{"entity_id":"fan.zhimi_de_407512436_mb3_s_2_air_purifier","preset_mode":"Auto"}},"style":{"top":"54%","left":"9%","--paper-item-icon-color":"#78838d","--paper-item-icon-active-color":"#26c6da"}},{"type":"state-icon","entity":"binary_sensor.purifier_mode_silent_2","icon":"mdi:power-sleep","title":"Night","tap_action":{"action":"call-service","service":"fan.set_preset_mode","service_data":{"entity_id":"fan.zhimi_de_407512436_mb3_s_2_air_purifier","preset_mode":"Night"}},"style":{"top":"54%","left":"19%","--paper-item-icon-color":"#78838d","--paper-item-icon-active-color":"#26c6da"}},{"type":"state-icon","entity":"binary_sensor.oczyszczacz_tryb_fan","icon":"mdi:fan","title":"Fan","tap_action":{"action":"call-service","service":"script.purifier_manual_fan"},"style":{"top":"54%","left":"29%","--paper-item-icon-color":"#78838d","--paper-item-icon-active-color":"#26c6da"}},{"type":"state-icon","entity":"binary_sensor.oczyszczacz_tryb_favorite","icon":"mdi:heart","title":"Favorite","tap_action":{"action":"call-service","service":"script.purifier_manual_favorite"},"style":{"top":"54%","left":"39%","--paper-item-icon-color":"#78838d","--paper-item-icon-active-color":"#ff9800"}},{"type":"conditional","conditions":[{"entity":"binary_sensor.oczyszczacz_tryb_fan","state":"on"}],"elements":[{"type":"state-icon","entity":"binary_sensor.purifier_fan1_2","icon":"mdi:fan-speed-1","title":"Poziom wentylatora 1","tap_action":{"action":"call-service","service":"fan.set_percentage","service_data":{"entity_id":"fan.zhimi_de_407512436_mb3_s_2_air_purifier","percentage":33}},"style":{"top":"70%","left":"12%","--paper-item-icon-color":"#78838d","--paper-item-icon-active-color":"#ff9800"}},{"type":"state-icon","entity":"binary_sensor.purifier_fan_2_2","icon":"mdi:fan-speed-2","title":"Poziom wentylatora 2","tap_action":{"action":"call-service","service":"fan.set_percentage","service_data":{"entity_id":"fan.zhimi_de_407512436_mb3_s_2_air_purifier","percentage":66}},"style":{"top":"70%","left":"25%","--paper-item-icon-color":"#78838d","--paper-item-icon-active-color":"#ff9800"}},{"type":"state-icon","entity":"binary_sensor.purifier_fan_3_2","icon":"mdi:fan-speed-3","title":"Poziom wentylatora 3","tap_action":{"action":"call-service","service":"fan.set_percentage","service_data":{"entity_id":"fan.zhimi_de_407512436_mb3_s_2_air_purifier","percentage":100}},"style":{"top":"70%","left":"38%","--paper-item-icon-color":"#78838d","--paper-item-icon-active-color":"#ff9800"}}]},{"type":"conditional","conditions":[{"entity":"binary_sensor.oczyszczacz_tryb_favorite","state":"on"}],"elements":[{"type":"icon","icon":"mdi:minus","title":"Zmniejsz poziom Favorite","tap_action":{"action":"call-service","service":"script.favorite_down"},"style":{"top":"70%","left":"12%","color":"#b8c4cc"}},{"type":"state-label","entity":"input_number.oczyszczacz_poziom_favorite","title":"Poziom Favorite","tap_action":{"action":"more-info"},"style":{"top":"70%","left":"25%","color":"#ff9800","font-size":"180%"}},{"type":"icon","icon":"mdi:plus","title":"Zwiększ poziom Favorite","tap_action":{"action":"call-service","service":"script.favorite_up"},"style":{"top":"70%","left":"38%","color":"#b8c4cc"}},{"type":"state-label","entity":"input_select.mi_air_purifier_3_3h_coverage","title":"Powierzchnia","tap_action":{"action":"more-info"},"style":{"top":"83%","left":"25%","color":"#ff9800","font-size":"90%"}}]},{"type":"conditional","conditions":[{"entity":"fan.zhimi_de_407512436_mb3_s_2_air_purifier","state":"on"}],"elements":[{"type":"state-label","entity":"sensor.pm2_5_mieszkanie","title":"PM2.5","tap_action":{"action":"more-info"},"style":{"top":"27%","left":"70.6%","color":"white","font-size":"140%","font-weight":"600"}},{"type":"state-label","entity":"sensor.zhimi_de_407512436_mb3_temperature_p_3_8","title":"Temperatura","tap_action":{"action":"more-info"},"style":{"top":"39%","left":"66.5%","color":"white","font-size":"72%"}},{"type":"state-label","entity":"sensor.zhimi_de_407512436_mb3_relative_humidity_p_3_7","title":"Wilgotność","tap_action":{"action":"more-info"},"style":{"top":"39%","left":"77%","color":"white","font-size":"72%"}}]},{"type":"conditional","conditions":[{"entity":"fan.zhimi_de_407512436_mb3_s_2_air_purifier","state":"off"}],"elements":[{"type":"state-label","entity":"sensor.zhimi_de_407512436_mb3_pm2_5_density_p_3_6","title":"PM2.5","tap_action":{"action":"more-info"},"style":{"top":"27%","left":"70.6%","color":"#8b949b","font-size":"140%","font-weight":"600"}},{"type":"state-label","entity":"sensor.zhimi_de_407512436_mb3_temperature_p_3_8","title":"Temperatura","tap_action":{"action":"more-info"},"style":{"top":"39%","left":"66.5%","color":"#8b949b","font-size":"72%"}},{"type":"state-label","entity":"sensor.zhimi_de_407512436_mb3_relative_humidity_p_3_7","title":"Wilgotność","tap_action":{"action":"more-info"},"style":{"top":"39%","left":"77%","color":"#8b949b","font-size":"72%"}}]},{"type":"state-label","entity":"sensor.zhimi_de_407512436_mb3_filter_life_level_p_4_3","title":"Pozostała żywotność filtra","tap_action":{"action":"more-info"},"style":{"top":"8%","left":"91%","color":"#707981","font-size":"80%"}},{"type":"state-label","entity":"sensor.zhimi_de_407512436_mb3_motor_speed_p_10_8","title":"Prędkość silnika","tap_action":{"action":"more-info"},"style":{"top":"62%","left":"90%","color":"#707981","font-size":"75%"}}]};
const ASSET_URL = new URL('./mi_air_purifier_3h.svg', import.meta.url).href;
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
  getCardSize() { return 5; }
  getGridOptions() { return { columns: 12, rows: 5, min_columns: 6 }; }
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
          if (typeof val === 'string' && (key === 'entity' || key === 'entity_id')) {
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
    } catch (error) {
      if (version !== this._renderVersion) return;
      this.replaceChildren(document.createTextNode('Mi Air Purifier 3H: ' + error.message));
      console.error('Mi Air Purifier 3H card initialization failed', error);
    }
  }
}
if (!customElements.get('mi-air-purifier-3h-card')) customElements.define('mi-air-purifier-3h-card', MiAirPurifier3HCard);
window.customCards = window.customCards || [];
if (!window.customCards.some(card => card.type === 'mi-air-purifier-3h-card')) {
  window.customCards.push({type:'mi-air-purifier-3h-card',name:'Mi Air Purifier 3H SVG',description:'Vector SVG air purifier dashboard'});
}
