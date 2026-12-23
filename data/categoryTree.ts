export interface CatNode {
  id: string;
  slug: string;
  name: string;
  name_kz: string;
  name_en: string;
  parent_id: string | null;
  image_url: null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  children?: CatNode[];
}

// Категории из дампа suncarhealthcare.kz (wsp_terms)
const CATEGORIES: CatNode[] = [
  { id: "cat-01", slug: "eeg",                        name: "Электроэнцефалография (ЭЭГ)", name_kz: "Электроэнцефалография (ЭЭГ)", name_en: "Electroencephalography (EEG)",                   parent_id: null, image_url: null, sort_order: 1,  is_active: true, created_at: "" },
  { id: "cat-02", slug: "emg",                        name: "Электромиография (ЭМГ)", name_kz: "Электромиография (ЭМГ)", name_en: "Electromyography (EMG)",                        parent_id: null, image_url: null, sort_order: 2,  is_active: true, created_at: "" },
  { id: "cat-03", slug: "ekg",                        name: "Электрокардиография (ЭКГ)", name_kz: "Электрокардиография (ЭКГ)", name_en: "Electrocardiography (ECG)",                     parent_id: null, image_url: null, sort_order: 3,  is_active: true, created_at: "" },
  { id: "cat-04", slug: "uzi",                        name: "Ультразвуковая диагностика (УЗИ)", name_kz: "Ультрадыбыстық диагностика (УДЗ)", name_en: "Ultrasound diagnostics",              parent_id: null, image_url: null, sort_order: 4,  is_active: true, created_at: "" },
  { id: "cat-05", slug: "iom",                        name: "Интраоперационный нейромониторинг (ИОМ)", name_kz: "Операция кезіндегі нейромониторинг (ИОМ)", name_en: "Intraoperative neuromonitoring (IONM)",       parent_id: null, image_url: null, sort_order: 5,  is_active: true, created_at: "" },
  { id: "cat-06", slug: "tms",                        name: "Транскраниальная магнитная стимуляция (ТМС)", name_kz: "Транскраниалды магниттік стимуляция (ТМС)", name_en: "Transcranial magnetic stimulation (TMS)",   parent_id: null, image_url: null, sort_order: 6,  is_active: true, created_at: "" },
  { id: "cat-07", slug: "psg",                        name: "Полисомнография (ПСГ)", name_kz: "Полисомнография (ПСГ)", name_en: "Polysomnography (PSG)",                         parent_id: null, image_url: null, sort_order: 7,  is_active: true, created_at: "" },
  { id: "cat-08", slug: "spiro",                      name: "Спирография", name_kz: "Спирография", name_en: "Spirography",                                   parent_id: null, image_url: null, sort_order: 8,  is_active: true, created_at: "" },
  { id: "cat-09", slug: "reo",                        name: "Реография (РЕО)", name_kz: "Реография (РЕО)", name_en: "Rheography (REO)",                               parent_id: null, image_url: null, sort_order: 9,  is_active: true, created_at: "" },
  { id: "cat-10", slug: "surdologiya",                name: "Сурдология", name_kz: "Сурдология", name_en: "Audiology",                                    parent_id: null, image_url: null, sort_order: 10, is_active: true, created_at: "" },
  { id: "cat-11", slug: "sluhovye-apparaty",          name: "Слуховые аппараты", name_kz: "Есту аппараттары", name_en: "Hearing aids",                             parent_id: null, image_url: null, sort_order: 11, is_active: true, created_at: "" },
  { id: "cat-12", slug: "reabilitaciya",              name: "Реабилитация", name_kz: "Оңалту", name_en: "Rehabilitation",                                  parent_id: null, image_url: null, sort_order: 12, is_active: true, created_at: "" },
  { id: "cat-13", slug: "biomehanika",                name: "Биомеханика", name_kz: "Биомеханика", name_en: "Biomechanics",                                   parent_id: null, image_url: null, sort_order: 13, is_active: true, created_at: "" },
  { id: "cat-14", slug: "psihofiziologiya",           name: "Психофизиология", name_kz: "Психофизиология", name_en: "Psychophysiology",                               parent_id: null, image_url: null, sort_order: 14, is_active: true, created_at: "" },
  { id: "cat-15", slug: "hirurgiya",                  name: "Хирургия", name_kz: "Хирургия", name_en: "Surgery",                                      parent_id: null, image_url: null, sort_order: 15, is_active: true, created_at: "" },
  { id: "cat-16", slug: "sredstva-individualnoj-zashhity", name: "Средства индивидуальной защиты", name_kz: "Жеке қорғаныс құралдары", name_en: "Personal protective equipment",           parent_id: null, image_url: null, sort_order: 16, is_active: true, created_at: "" },
  { id: "cat-17", slug: "erg",                        name: "Электроретинография (ЭРГ)", name_kz: "Электроретинография (ЭРГ)", name_en: "Electroretinography (ERG)",                     parent_id: null, image_url: null, sort_order: 17, is_active: true, created_at: "" },
  { id: "cat-18", slug: "sfigmografiya",              name: "Сфигмография", name_kz: "Сфигмография", name_en: "Sphygmography",                                  parent_id: null, image_url: null, sort_order: 18, is_active: true, created_at: "" },
];

export default CATEGORIES;
