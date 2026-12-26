import { Question } from '../types/assessment';
import { QUESTIONS_DATABASE } from './questionsData';

/**
 * الأسئلة الشائعة: the 5 ideas the assessments book asks most in each lesson (weekly + monthly tests).
 * Grouped by reading all 572 questions, since the book rarely repeats a question word for word.
 * A key is a question id, or "id#n" for part n of a question that packs several questions together.
 */
interface Idea {
  title: string;
  /** Book answers shown as the model answer; "label|key" puts a label before an answer that is unclear alone */
  answer: string[];
  /** Every place the book asks this idea; its length is the repeat count shown to students */
  asked: string[];
}

const WHY = 'u2_p31_monthly_why_5_15';
const RESULTS = 'u2_p32_results_1_7';
const RELATION = 'u2_p33_relation_questions';
const PROOF = 'u2_p33_proof_questions_1_10';

export const COMMON_IDEAS: Record<string, Idea[]> = {
  u1_l1: [
    {
      title: 'قارن بين الهضاب في قارتي آسيا وأوروبا، ووقّعها على الخريطة.',
      answer: ['u1_p3_q3_compare_plateaus', 'u1_p3_q1_tibet'],
      asked: ['u1_p3_q3_compare_plateaus', 'u1_p3_q1_tibet', 'u1_p3_q2_plateaus_asia', 'u1_p4_hw1_map#2', 'u1_p5_test_a1_map#2', 'u1_p6_test_b1_map#1', 'u1_p6_test_c1_map#1'],
    },
    {
      title: 'ما المسطحات المائية التي تحيط بآسيا وأوروبا؟ ولماذا تُعد كل منهما شبه جزيرة؟',
      answer: ['آسيا|u1_p6_test_b2_why', 'أوروبا|u1_p7_q2_europe_penin'],
      asked: ['u1_p6_test_b2_why', 'u1_p7_q2_europe_penin', 'u1_p2_q1_map', 'u1_p2_q1b_map2', 'u1_p2_q3_compare_geo'],
    },
    {
      title: 'ما أهمية السهل الأوروبي العظيم والسهول الفيضية في أوروبا؟',
      answer: ['u1_p5_test_a2_why'],
      asked: ['u1_p5_test_a2_why', 'u1_p5_test_a1_map#1', 'u1_p4_q1_map#3', 'u1_p4_hw1_map#1'],
    },
    {
      title: 'قارن بين الأهمية الاستراتيجية والاقتصادية لموقع آسيا وأوروبا.',
      answer: ['u1_p3_q2_compare_strat'],
      asked: ['u1_p3_q2_compare_strat', 'u1_p7_q4_strat_compare', 'u1_p6_test_b4_econ_compare'],
    },
    {
      title: 'بم تفسر: قلة الأهمية الاقتصادية لسهول سيبيريا؟ وما أنهارها؟',
      answer: ['u1_p5_q3_siberia'],
      asked: ['u1_p5_q3_siberia', 'u1_p4_q1_map#2', 'u1_p6_test_b1_map#2'],
    },
  ],
  u1_l2: [
    {
      title: 'ما أولى الدول المنتجة لكل معدن ولكل مصدر طاقة في آسيا وأوروبا؟',
      answer: ['المعادن|u1_p8_hw1_map', 'الفحم والغاز والبترول|u1_p13_hw1_map', 'الطاقة المتجددة|u1_p13_hw2_renewable_table'],
      asked: [
        'u1_p7_l2_q1a_iron', 'u1_p7_l2_q1b_manganese', 'u1_p8_q3_copper_europe', 'u1_p8_q4_chromium', 'u1_p8_hw1_map',
        'u1_p8_p2_q1a_bauxite', 'u1_p8_p2_q1b_uranium', 'u1_p9_test_a1_fill', 'u1_p10_test_b1_iron', 'u1_p11_test_c1_nickel',
        'u1_p10_compare_ti_baux', 'u1_p10_test_b4_compare', 'u1_p11_test_c4_compare_baux_mang', 'u1_p12_l2_coal', 'u1_p12_l2_petroleum',
        'u1_p12_map_hydro#1', 'u1_p13_hw1_map', 'u1_p13_hw2_renewable_table', 'u1_p14_test_a1_gas', 'u1_p14_test_a4_hydro_table',
        'u1_p14_test_b1_map', 'u1_p15_q1_map', 'u1_p15_q2_2_solar', 'u1_p15_q2_3_ukraine', 'u1_p15_q2_4_finland',
      ],
    },
    {
      title: 'بم تفسر: الأهمية الاقتصادية للمنجنيز؟',
      answer: ['u1_p7_l2_q2b_manganese_imp'],
      asked: ['u1_p7_l2_q2b_manganese_imp', 'u1_p9_test_a2a_manganese', 'u1_p10_test_b4_compare', 'u1_p11_test_c4_compare_baux_mang', 'u1_p15_q2_1_manganese', 'u1_p16_q4_6_manganese_heavy', 'u1_p16_q5_5_heavy_manganese'],
    },
    {
      title: 'بم تفسر: استخدام التيتانيوم في صناعة الطائرات والصواريخ؟',
      answer: ['u1_p9_q2_titanium_planes'],
      asked: ['u1_p9_q2_titanium_planes', 'u1_p10_test_b2a_ti', 'u1_p11_test_c2a_ti_rockets', 'u1_p15_q3_6_ti_planes', 'u1_p9_hw3_compare_three', 'u1_p10_compare_ti_baux'],
    },
    {
      title: 'بم تفسر: الأهمية الاقتصادية للبوكسيت؟',
      answer: ['u1_p8_p2_q2_bauxite_why'],
      asked: ['u1_p8_p2_q2_bauxite_why', 'u1_p10_test_b2b_baux', 'u1_p15_q3_7_bauxite_imp', 'u1_p9_hw3_compare_three', 'u1_p10_compare_ti_baux', 'u1_p11_test_c4_compare_baux_mang'],
    },
    {
      title: 'ما مشكلات التعدين في آسيا وأوروبا؟ وكيف تواجهها القارتان؟',
      answer: ['u1_p14_hw1_mining_issues', 'u1_p14_mining_proposals'],
      asked: ['u1_p14_hw1_mining_issues', 'u1_p14_mining_proposals', 'u1_p14_hw2_solutions_proof', 'u1_p14_test_a2a_why_mining', 'u1_p15_q3_2_mining_risks', 'u1_p16_q4_2_mining_solutions'],
    },
  ],
  u2_l1: [
    {
      title: 'ما المقصود بالكتابة المسمارية؟ وما الأثر الناتج عن اختراعها؟',
      answer: ['u1_p19_test_a3_cuneiform_def', 'u1_p17_q_cuneiform_effect'],
      asked: ['u1_p19_test_a3_cuneiform_def', 'u1_p17_q_cuneiform_effect', 'u1_p18_hw1_cuneiform_rel', 'u1_p18_hw3_compare_iraq_phoe', `${RESULTS}#2`],
    },
    {
      title: 'بم تفسر: أهمية الأبجدية الفينيقية؟',
      answer: ['u1_p19_test_a2_alphabet_why'],
      asked: ['u1_p19_test_a2_alphabet_why', 'u1_p19_test_b4b_alphabet_great', 'u1_p18_hw3_compare_iraq_phoe', `${WHY}#6`],
    },
    {
      title: 'ما نتائج سياسة العنف التي اتبعها الآشوريون؟ وبم تفسر سقوط دولتهم؟',
      answer: ['النتائج|u1_p19_test_a4_assyrian_violence', 'سبب السقوط|u1_p19_test_b2_assyria_fall'],
      asked: ['u1_p19_test_a4_assyrian_violence', 'u1_p19_test_b2_assyria_fall', `${RESULTS}#7`],
    },
    {
      title: 'من هو حمورابي؟ وما أهمية قوانينه؟',
      answer: ['حمورابي أشهر ملوك الدولة البابلية الأولى، وقوانينه|u1_p17_q3_hammurabi_laws'],
      asked: ['u1_p17_q3_hammurabi_laws', 'u1_p19_test_a1_hammurabi', 'u1_p19_test_b1_babylon_king'],
    },
    {
      title: 'بم تفسر: قيام الحضارات القديمة في آسيا وبلاد الرافدين؟',
      answer: ['u1_p17_q2_rise_factors', 'u2_p31_monthly_why_3'],
      asked: ['u1_p17_q2_rise_factors', 'u2_p28_monthly_why_1_15', 'u2_p31_monthly_why_3'],
    },
  ],
  u2_l2: [
    {
      title: 'ما المقصود بسد مأرب؟ وما نتائج انهياره؟ ودلل على براعة اليمنيين في العمارة.',
      answer: ['u2_p23_marib_def', 'u1_p20_l2_marib_collapse', 'u2_p22_test_a5_yemen_architecture'],
      asked: ['u2_p23_marib_def', 'u1_p20_l2_marib_collapse', 'u2_p22_test_a5_yemen_architecture', 'u2_p31_monthly_why_4', 'u2_p21_hw_architecture_proof', `${PROOF}#3`],
    },
    {
      title: 'بم تفسر: تقدم الزراعة في اليمن قديمًا؟',
      answer: ['u2_p21_agri_advance'],
      asked: ['u2_p21_agri_advance', 'u2_p22_test_c2_yemen_agri_why', `${WHY}#5`],
    },
    {
      title: 'ما المقصود بخط المسند؟',
      answer: ['u2_p21_musnad_def'],
      asked: ['u2_p21_musnad_def', 'u2_p22_test_a3_musnad_def', 'u2_p22_test_c1_himyar_alphabet'],
    },
    {
      title: 'دلل: تأثرت حضارات اليمن القديم بالديانات السماوية.',
      answer: ['u2_p21_monotheism'],
      asked: ['u2_p21_monotheism', 'u2_p23_yemen_monotheism_proof', 'u2_p22_test_a4_himyar_monotheism'],
    },
    {
      title: 'ما عوامل قيام الحضارات في اليمن القديم؟ وما أهمية موقعها؟',
      answer: ['u1_p20_l2_yemen_factors'],
      asked: ['u1_p20_l2_yemen_factors', 'u2_p22_test_a2_yemen_rise', 'u2_p22_test_b4_yemen_loc_res'],
    },
  ],
  u2_l3: [
    {
      title: 'دلل: برع الهنود القدماء في العلوم (الرياضيات والفلك والطب).',
      answer: ['u2_p25_test_c4_science_summary', 'u2_p23_india_medicine'],
      asked: ['u2_p25_test_c4_science_summary', 'u2_p24_india_science', 'u2_p25_test_b4_two_fields', 'u2_p25_test_b3_astronomy', 'u2_p23_india_medicine', 'u2_p24_test_a2b_medicine', `${PROOF}#5`, `${PROOF}#9`],
    },
    {
      title: 'بم تفسر: أهمية طريق الحرير ونشاط تجارة الصين مع العالم؟',
      answer: ['u2_p27_test_b2_silk_road_why', 'u2_p27_test_a2_trade_activity'],
      asked: ['u2_p27_test_b2_silk_road_why', 'u2_p27_test_a2_trade_activity', 'u2_p26_silk_road_trade', 'u2_p27_test_b4_trade_flourish', 'u2_p28_test_c3_silk_road_res', `${WHY}#7`],
    },
    {
      title: 'بم تفسر: استخدام الهنود الأوزان والأختام في التجارة؟',
      answer: ['الأوزان|u2_p23_india_weights_hw', 'الأختام|u2_p25_test_c2a_seals'],
      asked: ['u2_p23_india_weights_hw', 'u2_p24_test_a4_weights', 'u2_p25_test_c2b_cubic_weights', 'u2_p25_test_c2a_seals', `${WHY}#8`],
    },
    {
      title: 'بم تفسر: بناء سور الصين العظيم؟ ولماذا يُعد أعظم إنجازات الصين المعمارية؟',
      answer: ['u2_p28_test_c2_wall_why', 'u2_p27_china_wall_greatest'],
      asked: ['u2_p28_test_c2_wall_why', 'u2_p27_china_wall_greatest', 'u2_p27_test_a5_arch_achieve', 'u2_p27_test_b1_wall_arch', `${PROOF}#10`],
    },
    {
      title: 'دلل: براعة الصينيين في مجال الطب.',
      answer: ['u2_p27_test_a3_medicine_proof'],
      asked: ['u2_p27_test_a3_medicine_proof', 'u2_p26_china_medicine', 'u2_p28_test_c5_china_medicine'],
    },
  ],
  u2_l4: [
    {
      title: 'دلل: اهتم المسلمون بالعلم والعلماء (هارون الرشيد مثالًا).',
      answer: ['u2_p29_science_knowledge', 'u2_p29_harun_rashid'],
      asked: ['u2_p29_science_knowledge', 'u2_p29_harun_rashid', 'u2_p31_test_c1_science_types', 'u2_p29_science_education_proof', 'u2_p31_test_b5_science_achievements', `${PROOF}#6`, `${PROOF}#8`],
    },
    {
      title: 'ما نتائج ضعف الخلفاء؟ وبم تفسر سقوط الدولتين الأموية والعباسية؟',
      answer: ['نتائج ضعف الخلفاء العباسيين|u2_p30_test_a4_abbasid2_weak_res', 'سقوط الدولة الأموية|u2_p31_test_c2_umayyad_fall_why', `سقوط الخلافة العباسية|${WHY}#10`],
      asked: ['u2_p30_test_a4_abbasid2_weak_res', 'u2_p29_abbasid_decline', 'u2_p30_test_b4_umayyad_weak_res', 'u2_p31_test_c2_umayyad_fall_why', `${WHY}#10`],
    },
    {
      title: 'بم تفسر: ازدهار التجارة في الحضارة الإسلامية؟',
      answer: ['u2_p30_hw1_trade_why'],
      asked: ['u2_p30_hw1_trade_why', 'u2_p28_islam_trade', 'u2_p30_test_a2_trade_why', 'u2_p32_monthly_why_12_trade'],
    },
    {
      title: 'ما العلاقة بين حركة الترجمة والنهضة الأوروبية الحديثة؟',
      answer: ['u2_p30_hw2_translation_renaissance'],
      asked: ['u2_p30_hw2_translation_renaissance', 'u2_p31_test_c4_translation_results', `${RELATION}#2`, `${PROOF}#7`],
    },
    {
      title: 'ما عوامل قيام الحضارة الإسلامية وازدهارها؟',
      answer: ['u2_p28_islam_factors'],
      asked: ['u2_p28_islam_factors', 'u2_p30_test_a5_rise_factors_two', `${WHY}#9`],
    },
  ],
  u3_l1: [
    {
      title: 'إلى أي نظام غابات تنتمي أشجار الزان؟ وما أهميتها الاقتصادية؟',
      answer: ['u3_p38_beech_system', 'u3_p38_beech_econ_why'],
      asked: ['u3_p38_beech_system', 'u3_p38_beech_econ_why', 'u3_p39_test_a4_correct_beech', 'u3_p39_test_b1_beech_furniture', 'u3_p40_test_c5_trees_econ_proof', 'u3_p53_beech_bamboo_same_system_proof', 'u3_p53_tf2_beech_furniture', 'u3_p54_why5_deciduous_econ'],
    },
    {
      title: 'ما تأثير الرياح الموسمية صيفًا وشتاءً على الغابات الموسمية؟',
      answer: ['صيفًا تسقط الأمطار|u3_p36_test_b2_summer_rain_why', 'شتاءً يسود الجفاف|u3_p37_test_c2_winter_dry_why'],
      asked: ['u3_p36_test_b2_summer_rain_why', 'u3_p37_test_c2_winter_dry_why', 'u3_p35_monsoon_summer_winds', 'u3_p36_test_a4_monsoon_summer_res', 'u3_p37_test_b4_winter_winds', 'u3_p54_why2_monsoon_winter_dry', 'u3_p55_results1_monsoon_summer'],
    },
    {
      title: 'دلل: للنشاط البشري تأثير سلبي على الغابات النفضية وحيواناتها.',
      answer: ['u3_p38_human_deciduous_proof'],
      asked: ['u3_p38_human_deciduous_proof', 'u3_p38_hw1_human_harm_deciduous', 'u3_p39_test_a5_human_harm_proof', 'u3_p40_test_c2_remove_deciduous_why', 'u3_p53_beech_animals_decrease_why', 'u3_p54_why6_deciduous_animals_decline', 'u3_p58_rel2_human_deciduous_vegetation'],
    },
    {
      title: 'إلى أي نظام غابات تنتمي أشجار الصنوبر؟ وما أهميتها الاقتصادية؟',
      answer: ['u3_p38_coniferous_map_q', 'u3_p54_why7_conifer_econ'],
      asked: ['u3_p54_why7_conifer_econ', 'u3_p38_coniferous_map_q', 'u3_p39_test_a1_pine_industry', 'u3_p40_test_b4_correct_pine', 'u3_p40_test_c5_trees_econ_proof', 'u3_p53_tf1_pine_monsoon'],
    },
    {
      title: 'ما الأهمية الاقتصادية للغابات الموسمية وأشجار الخيزران؟',
      answer: ['الغابات الموسمية|u3_p36_test_a2_monsoon_econ', 'الخيزران في صناعة السفن|u3_p35_bamboo_ships_why'],
      asked: ['u3_p36_test_a2_monsoon_econ', 'u3_p35_bamboo_ships_why', 'u3_p35_bamboo_system', 'u3_p53_bamboo_econ_q', 'u3_p53_beech_bamboo_same_system_proof', 'u3_p54_why3_monsoon_econ'],
    },
  ],
  u3_l2: [
    {
      title: 'بم تفسر: ندرة السكان والنبات والحيوان في الصحاري الباردة؟',
      answer: ['u3_p46_cold_desert_population_why', 'u3_p46_frozen_soil_results'],
      asked: ['u3_p46_cold_desert_population_why', 'u3_p46_frozen_soil_results', 'u3_p46_climate_cold_desert_proof', 'u3_p46_hw2_cold_desert_biodiversity', 'u3_p47_test_b2_cold_agri_hurdles_why', 'u3_p48_test_c3_few_animals_cold_proof', 'u3_p55_why14_cold_desert_low_pop', 'u3_p55_why15_cold_desert_no_plants', 'u3_p56_proof9_cold_desert_low_biodiversity'],
    },
    {
      title: 'خريطة: إلى أي نظام حشائش أو صحارٍ يشير الجزء المظلل؟',
      answer: ['التندرا|u3_p42_tundra_map_dist', 'السافانا والإستبس|u3_p41_hw1_compare_savanna_steppe', 'الصحاري الحارة|u3_p47_test_a1_hot_desert_map', 'وسط آسيا|u3_p47_test_b1_gobi_map'],
      asked: ['u3_p43_test_a1_steppe_map', 'u3_p43_test_b1_savanna_map', 'u3_p44_test_c1_tundra_map', 'u3_p47_test_a1_hot_desert_map', 'u3_p47_test_b1_gobi_map', 'u3_p48_test_c1_map_deserts', 'u3_p53_monthly_map_grass', 'u3_p53_monthly_map_desert'],
    },
    {
      title: 'دلل: يتعرض نظام حشائش الإستبس وحيواناته لأخطار عديدة، وقدم مقترحًا لمواجهتها.',
      answer: ['u3_p41_steppe_dangers_proof', 'u3_p43_test_a5_steppe_proposals', 'u3_p44_test_b4_correct_steppe_danger'],
      asked: ['u3_p41_steppe_dangers_proof', 'u3_p43_test_a5_steppe_proposals', 'u3_p44_test_b4_correct_steppe_danger', 'u3_p43_test_a4_correct_steppe_extinct', 'u3_p44_test_c3_steppe_dangers_proof', 'u3_p54_tf4_buffalo_extinction', 'u3_p56_proof5_steppe_threats'],
    },
    {
      title: 'إلى أي نظام حشائش أو صحارٍ ينتمي الحيوان الذي في الصورة؟',
      answer: ['الطاووس|u3_p40_peacock_grasslands', 'الجاموس البري|u3_p41_buffalo_pic_q', 'u3_p44_test_c4_correct_tundra_animals', 'u3_p47_test_a4_correct_reindeer', 'u3_p48_test_b4_correct_gazelle'],
      asked: ['u3_p40_peacock_grasslands', 'u3_p41_buffalo_pic_q', 'u3_p44_test_c4_correct_tundra_animals', 'u3_p45_gazelle_pic_q', 'u3_p46_reindeer_cold_desert_q', 'u3_p47_test_a4_correct_reindeer', 'u3_p48_test_b4_correct_gazelle'],
    },
    {
      title: 'قارن بين السافانا في آسيا والسافانا في إفريقيا (النباتات والحيوانات).',
      answer: ['النباتات|u3_p41_savanna_asia_africa_why', 'الحيوانات|u3_p56_proof3_savanna_asia_animals_less'],
      asked: ['u3_p41_savanna_asia_africa_why', 'u3_p41_savanna_animals_asia_proof', 'u3_p44_test_b3_savanna_animals_proof', 'u3_p44_test_c2_savanna_asia_diff_why', 'u3_p56_proof2_savanna_asia_africa_diff', 'u3_p56_proof3_savanna_asia_animals_less'],
    },
  ],
  u3_l3: [
    {
      title: 'ما التأثيرات السلبية للأعاصير المدارية والانهيارات الجليدية؟ وكيف نواجهها؟',
      answer: ['u3_p51_hw1_compare_cyclone_avalanche'],
      asked: ['u3_p51_hw1_compare_cyclone_avalanche', 'u3_p57_compare_cyclone_avalanche_table', 'u3_p50_class2_env_dangers', 'u3_p50_tropical_cyclones_impact', 'u3_p50_avalanches_proposal', 'u3_p52_test_c5_cyclones_proposal', 'u3_p57_proof15_avalanches_negative_impacts'],
    },
    {
      title: 'دلل: تواجه النظم النهرية العديد من الأخطار، وقدم مقترحًا لمواجهتها.',
      answer: ['u3_p50_hw3_river_dangers_proof', 'u3_p49_river_protection_proposal'],
      asked: ['u3_p50_hw3_river_dangers_proof', 'u3_p49_river_protection_proposal', 'u3_p51_test_a4_river_threats_proof', 'u3_p52_test_b5_river_proposal', 'u3_p56_proof10_river_species_threats'],
    },
    {
      title: 'أين تنتشر الشعاب المرجانية؟ ولماذا تختفي من أوروبا؟',
      answer: ['u3_p49_coral_reefs_spread_q'],
      asked: ['u3_p49_coral_reefs_spread_q', 'u3_p50_hw1_compare_wetlands_coral', 'u3_p51_test_a2_correct_coral_spread', 'u3_p52_test_b1_coral_pic', 'u3_p55_why18_no_coral_reefs_europe'],
    },
    {
      title: 'دلل: تتعدد جهود آسيا وأوروبا لحماية النظم البيئية.',
      answer: ['u3_p50_env_efforts_proof', 'u3_p51_hw2_asian_env_efforts_proof'],
      asked: ['u3_p50_env_efforts_proof', 'u3_p51_hw2_asian_env_efforts_proof', 'u3_p52_test_c2_correct_yangtze', 'u3_p52_test_c3_green_deal_why', 'u3_p57_whatif2_retreat_env_efforts'],
    },
    {
      title: 'دلل: تواجه نظم الأراضي الرطبة العذبة العديد من الأخطار، وقدم مقترحًا لمواجهتها.',
      answer: ['u3_p49_wetlands_dangers_proof', 'u3_p51_test_a5_wetlands_proposal'],
      asked: ['u3_p49_wetlands_dangers_proof', 'u3_p51_test_a5_wetlands_proposal', 'u3_p52_test_c4_wetlands_dangers_proof', 'u3_p57_proof14_wetlands_risks'],
    },
  ],
  u4_l1: [
    {
      title: 'ماذا فعل الإسكندر الأكبر في مصر؟ (بناء الإسكندرية وإعادة تنظيم الحكم)',
      answer: ['سبب بناء الإسكندرية|u4_p62_test_c2_alexandria_build_why', 'تنظيم الحكم|u4_p62_test_b5_alexander_admin_proof'],
      asked: ['u4_p62_test_c2_alexandria_build_why', 'u4_p62_test_b5_alexander_admin_proof', 'u4_p59_alexandria_build_why', 'u4_p59_alexander_admin_reorg', 'u4_p67_why10_alexandria_build_why', 'u4_p67_proof5_alexander_admin_reorg'],
    },
    {
      title: 'أثبت: لم تعتمد بلاد اليونان على الزراعة فقط في اقتصادها.',
      answer: ['u4_p60_hw2_greece_not_only_agri', 'u4_p67_why9_greece_not_only_agri_why'],
      asked: ['u4_p60_hw2_greece_not_only_agri', 'u4_p67_why9_greece_not_only_agri_why', 'u4_p59_greece_econ_activity', 'u4_p59_greece_city_impact', 'u4_p61_test_a5_greek_economy_proof'],
    },
    {
      title: 'دلل: تأثرت الحضارة اليونانية بالحضارة المصرية في الفن والعلوم والفلسفة.',
      answer: ['u4_p61_greek_egypt_art_proof', 'u4_p61_hw3_greek_science_proof'],
      asked: ['u4_p61_greek_egypt_art_proof', 'u4_p61_hw3_greek_science_proof', 'u4_p67_proof3_greek_art_egyptian', 'u4_p68_proof10_greek_egypt_influence'],
    },
    {
      title: 'بم تفسر: وجود علاقات تجارية قوية بين مصر وبلاد اليونان؟',
      answer: ['u4_p61_hw1_trade_egypt_greece_why'],
      asked: ['u4_p61_hw1_trade_egypt_greece_why', 'u4_p62_test_b3_egypt_greece_trade_proof', 'u4_p67_why4_trade_egypt_greece', 'u4_p67_final_fill2_crete_egypt'],
    },
    {
      title: 'صف موقع بلاد اليونان، وما النتائج المترتبة عليه؟',
      answer: ['u4_p59_greece_location_desc', 'u4_p59_greece_location_results'],
      asked: ['u4_p59_greece_location_desc', 'u4_p59_greece_location_results', 'u4_p62_test_b2_greece_location_why', 'u4_p62_test_c1_greece_continent_dir'],
    },
  ],
  u4_l2: [
    {
      title: 'قارن بين موقف دقلديانوس وموقف قسطنطين الأول من المسيحية.',
      answer: ['u4_p64_compare_diocletian_constantine', 'u4_p66_test_c4_martyrs_era_proof'],
      asked: ['u4_p64_compare_diocletian_constantine', 'u4_p66_test_c4_martyrs_era_proof', 'u4_p65_test_a4_constantine_best_proof', 'u4_p67_final_fill1_constantine', 'u4_p67_why5_martyrs_era_name', 'u4_p68_proof8_constantine_safety'],
    },
    {
      title: 'قارن بين الفن الشعبي والفن الديني في الحقبة القبطية.',
      answer: ['u4_p66_test_c5_compare_folk_religious_art'],
      asked: ['u4_p66_test_c5_compare_folk_religious_art', 'u4_p65_hw3_coptic_art_types_proof', 'u4_p66_test_b4_coptic_folk_art_def', 'u4_p67_proof6_folk_art_daily_life', 'u4_p68_def2_folk_art', 'u4_p68_def3_religious_art'],
    },
    {
      title: 'بم تفسر: تدهور الزراعة في روما واضطرارها لاستيراد القمح؟',
      answer: ['u4_p63_rome_agri_decline_why', 'u4_p63_hw1_rome_wheat_import_why'],
      asked: ['u4_p63_rome_agri_decline_why', 'u4_p63_hw1_rome_wheat_import_why', 'u4_p63_correct_roman_economy', 'u4_p66_test_c3_agri_decline_results', 'u4_p67_final_fill5_roman_agri'],
    },
    {
      title: 'بم تفسر: إقبال المصريين على اعتناق المسيحية بعد دخولها مصر؟',
      answer: ['u4_p66_test_b2_why_embrace_christianity'],
      asked: ['u4_p66_test_b2_why_embrace_christianity', 'u4_p64_monastery_pic_name_role#2', 'u4_p67_why6_why_egyptians_accepted_christianity'],
    },
    {
      title: 'بم تفسر: تعرض مصر لمجاعة في عهد الإمبراطور تراجان؟',
      answer: ['u4_p65_test_a2_trajan_famine_why'],
      asked: ['u4_p65_test_a2_trajan_famine_why', 'u4_p64_trajan_famine_results', 'u4_p67_why7_trajan_famine_why'],
    },
  ],
};

export interface CommonPhrasing {
  key: string;
  prompt: string;
  /** Empty when the book database has no separate answer for this part */
  answer: string;
  week: number;
  page: number;
}

export interface CommonQuestion {
  title: string;
  answers: string[];
  phrasings: CommonPhrasing[];
}

export interface CommonLesson {
  lessonId: string;
  unitTitle: string;
  lessonTitle: string;
  questions: CommonQuestion[];
}

const byId = new Map<string, Question>(QUESTIONS_DATABASE.map(q => [q.id, q]));

/** Part n of "1- … 2- …" (prompts) or "1: … 2: …" (answers); '' when the text has no such part. */
export function partOf(text: string, n: string): string {
  return text.match(new RegExp(`(?:^|\\s)${n}[-:]\\s(.*?)(?=\\s\\d{1,2}[-:]\\s|$)`))?.[1].trim() ?? '';
}

/** Drops the book's labels ("التقييم الأسبوعي (نموذج أ):", "السؤال الثاني:", "2- "), which mean nothing outside the book. */
const cleanPrompt = (s: string) => {
  const t = s
    .replace(/^(التقييم الأسبوعي|التدريب الشهري|الأداء المنزلي|الفترة الثانية|فكر وأجب|فكر وعبر)\s*(\(نموذج [أ-ي]\))?\s*:\s*/, '')
    .replace(/^السؤال \S+:\s*/, '')
    .replace(/^[أ-ي]\)\s*/, '')
    .replace(/\.{4,}/g, '.....');
  return /(^|\s)1-\s.*\s2-\s/.test(t) ? t : t.replace(/^\d+-\s*/, '').replace(/^(أكمل|دلل|بم تفسر|ما المقصود بـ|اختر|ما العلاقة بين)(\s?:)\s*(\d+|[أ-ي])-\s*/, '$1: ');
};

function lookup(key: string): CommonPhrasing {
  const [id, part] = key.split('#');
  const q = byId.get(id);
  if (!q) throw new Error(`commonQuestions: unknown question ${id}`);
  return {
    key,
    prompt: part ? partOf(q.prompt, part) : cleanPrompt(q.prompt),
    answer: part ? partOf(q.correctAnswer, part) : q.correctAnswer,
    week: q.weekNumber,
    page: q.sourcePage,
  };
}

export const COMMON_QUESTIONS: CommonLesson[] = Object.entries(COMMON_IDEAS).map(([lessonId, ideas]) => {
  const lesson = QUESTIONS_DATABASE.find(q => q.lessonId === lessonId)!;
  return {
    lessonId,
    unitTitle: lesson.unitTitle,
    lessonTitle: lesson.lessonTitle,
    questions: ideas.map(i => ({
      title: i.title,
      answers: i.answer.map(a => {
        const [key, label] = a.split('|').reverse();
        const { answer } = lookup(key);
        return label ? `${label}: ${answer}` : answer;
      }),
      phrasings: i.asked.map(lookup).sort((a, b) => a.page - b.page),
    })),
  };
});
