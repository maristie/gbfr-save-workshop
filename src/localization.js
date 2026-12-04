import { INVENTORY_TERMS } from './inventory-terms.js'
import { MATERIAL_ITEM_TERMS } from './material-terms.js'

export const LANGUAGE_OPTIONS = [
  { value: 'en', label: 'English', htmlLang: 'en' },
  { value: 'ja', label: '日本語', htmlLang: 'ja' },
  { value: 'zh-CN', label: '简体中文', htmlLang: 'zh-Hans' },
  { value: 'zh-TW', label: '繁體中文', htmlLang: 'zh-Hant' },
]

const LANGUAGE_KEY = 'gbfr-save-workshop-language'
const SUPPORTED_LANGUAGES = new Set(LANGUAGE_OPTIONS.map(({ value }) => value))
const LANGUAGE_INDEX = { ja: 0, 'zh-CN': 1, 'zh-TW': 2 }

// Each row is Japanese, Simplified Chinese, and Traditional Chinese, in that order.
const UI_TRANSLATIONS = {
  'SAVE FILE EDITOR': ['セーブデータ編集', '存档编辑器', '存檔編輯器'],
  'Relink Save Workshop home': ['Relink Save Workshop ホーム', 'Relink Save Workshop 首页', 'Relink Save Workshop 首頁'],
  'LOCAL MODE': ['ローカルモード', '本地模式', '本機模式'],
  Language: ['言語', '语言', '語言'],
  'Switch save': ['セーブを切り替える', '切换存档', '切換存檔'],
  'Open save': ['セーブを開く', '打开存档', '開啟存檔'],
  'FIELD KIT': ['フィールドキット', '战术工具', '戰術工具'],
  'WEB EDITION': ['ウェブ版', '网页版', '網頁版'],
  PROGRESSION: ['進行状況', '进度', '進度'],
  'Edit bag items.': ['所持品を編集。', '编辑背包物品。', '編輯背包物品。'],
  'STACKABLE ITEMS': ['スタック可能アイテム', '可堆叠物品', '可堆疊物品'],
  'Show unowned items': ['未所持アイテムを表示', '显示未持有物品', '顯示未持有物品'],
  'Items and materials': ['アイテムと素材', '物品与素材', '物品與素材'],
  'Set quantities for stackable items, or add and remove Sigils and Wrightstones. The editor checks each changed record and the save checksum before download.': ['スタック可能なアイテムの数量を設定したり、ジーンや加護を追加・削除したりできます。ダウンロード前に変更レコードとセーブのチェックサムを検証します。', '设置可堆叠物品的数量，或添加、移除因子与辉石。下载前会检查每条更改记录和存档校验和。', '設定可堆疊物品的數量，或新增、移除因子與輝石。下載前會檢查每筆變更紀錄與存檔檢查碼。'],
  'Set quantities for materials, currency, consumables, and other stackable items. Enable Show unowned items to add cataloged items with complete zero-quantity rows in this save. The save field accepts 0–2,147,483,647.': ['素材、通貨、消耗品などの数量を設定できます。「未所持アイテムを表示」を有効にすると、セーブ内に完全な数量ゼロのレコードがあるアイテムを追加できます。保存フィールドは0～2,147,483,647に対応します。', '设置素材、货币、消耗品等物品的数量。启用「显示未持有物品」后，可添加存档中具有完整零数量记录的已收录物品。存档字段范围为 0–2,147,483,647。', '設定素材、貨幣、消耗品等物品的數量。啟用「顯示未持有物品」後，可新增存檔中具有完整零數量紀錄的已收錄物品。存檔欄位範圍為 0–2,147,483,647。'],
  'Search item names, IDs, hashes, or slot': ['アイテム名、ID、ハッシュ、スロットを検索', '搜索物品名称、ID、哈希或槽位', '搜尋物品名稱、ID、雜湊或欄位'],
  'Current amount': ['現在の数量', '当前数量', '目前數量'],
  'New amount': ['変更後の数量', '新数量', '新數量'],
  'Ready to apply': ['適用準備完了', '待应用', '待套用'],
  'Edit several amounts, then apply them together.': ['複数の数量を編集してから、一括で適用できます。', '可以先修改多个物品的数量，再一次性应用。', '可以先修改多個物品的數量，再一次套用。'],
  'Apply all amounts': ['すべての数量を適用', '应用所有数量', '套用所有數量'],
  'Apply item amounts first': ['先にアイテム数量を適用', '请先应用物品数量', '請先套用物品數量'],
  'Item amount applied.': ['アイテム数量を適用しました。', '已应用物品数量。', '已套用物品數量。'],
  'Item amounts applied.': ['アイテム数量を一括適用しました。', '已批量应用物品数量。', '已批次套用物品數量。'],
  'Item amounts unchanged.': ['アイテム数量に変更はありません。', '物品数量未更改。', '物品數量未變更。'],
  AMOUNT: ['数量', '数量', '數量'],
  Quantity: ['数量', '数量', '數量'],
  Unit: ['ユニット', '单位', '單位'],
  'active stacks': ['有効なスタック', '已启用堆叠', '已啟用堆疊'],
  editable: ['編集可能', '可编辑', '可編輯'],
  'Show more items': ['さらにアイテムを表示', '显示更多物品', '顯示更多物品'],
  'No matching bag items.': ['一致する所持品はありません。', '没有匹配的背包物品。', '沒有符合的背包物品。'],
  'Unavailable': ['利用不可', '不可用', '無法使用'],
  'Read-only: item or quantity fields are incomplete or ambiguous.': ['読み取り専用：アイテムまたは数量項目が不完全か、曖昧です。', '只读：物品或数量字段不完整或不明确。', '唯讀：物品或數量欄位不完整或不明確。'],
  'Mastery Points': ['マスタリーポイント', '精通点数', '精通點數'],
  'Set your Mastery Points.': ['マスタリーポイントを設定。', '设置精通点数。', '設定精通點數。'],
  'Choose the balance to keep in your save. The editor verifies the value before downloading the edited copy.': ['セーブデータに保存するポイント数を指定できます。編集済みコピーのダウンロード前に値を検証します。', '设置要保留在存档中的点数。下载编辑后的副本前会验证该数值。', '設定要保留在存檔中的點數。下載編輯後的副本前會驗證該數值。'],
  'PROFILE BALANCE': ['プロフィール残高', '个人资料余额', '個人資料餘額'],
  'CURRENT BALANCE': ['現在の残高', '当前余额', '目前餘額'],
  'NEW AMOUNT': ['新しい数量', '新数量', '新數量'],
  'Apply amount': ['数量を適用', '应用数量', '套用數量'],
  'Pending amount': ['変更予定の数量', '待应用数量', '待套用數量'],
  'Mastery Points are read-only in this save.': ['このセーブデータのマスタリーポイントは読み取り専用です。', '此存档中的精通点数为只读。', '此存檔中的精通點數為唯讀。'],
  'The value field is missing, duplicated, or incomplete.': ['値の項目がないか、重複または不完全です。', '数值字段缺失、重复或不完整。', '數值欄位缺少、重複或不完整。'],
  'Mastery Points amount unchanged.': ['マスタリーポイント数は変更されていません。', '精通点数未更改。', '精通點數未變更。'],
  'Mastery Points change queued.': ['マスタリーポイントの変更を保留しました。', '已暂存精通点数更改。', '已暫存精通點數變更。'],
  'The Mastery Points field is missing or ambiguous in this save.': ['このセーブデータのマスタリーポイント項目がないか、特定できません。', '此存档中的精通点数字段缺失或不明确。', '此存檔中的精通點數欄位缺少或不明確。'],
  'Couldn’t apply this change.': ['変更を適用できませんでした。', '无法应用此更改。', '無法套用這項變更。'],
  'Couldn’t open this save.': ['セーブを開けませんでした。', '无法打开此存档。', '無法開啟此存檔。'],
  Dismiss: ['閉じる', '关闭', '關閉'],
  'INDEPENDENT COMMUNITY TOOL · SAVE FILES NEVER LEAVE YOUR BROWSER': ['コミュニティ制作ツール · セーブデータはブラウザーの外に送信されません', '独立社区工具 · 存档不会离开浏览器', '獨立社群工具 · 存檔不會離開瀏覽器'],
  'DESIGNED FOR KEYBOARD, MOUSE & TOUCH': ['キーボード・マウス・タッチ操作に対応', '支持键盘、鼠标和触控操作', '支援鍵盤、滑鼠與觸控操作'],
  'Customize your Relink save.': ['Relinkのセーブデータをカスタマイズ。', '自定义 Relink 存档。', '自訂 Relink 存檔。'],
  'Read a Relink save, adjust overmastery stats and Mastery Points, edit existing stackable item quantities, add Sigils and Wrightstones, or choose equipment from the catalog. Then download a verified copy.': ['Relinkのセーブデータを読み込み、オーバーマスタリーやマスタリーポイント、所持アイテムの数量を調整し、ジーンや加護を追加・削除できます。検証済みのコピーをダウンロードしてください。', '读取 Relink 存档，调整角色强化属性、精通点数和已有物品数量，添加或移除因子与辉石。然后下载经过验证的副本。', '讀取 Relink 存檔，調整角色強化屬性、精通點數與已有物品數量，新增或移除因子與輝石。然後下載經過驗證的副本。'],
  'Read a Relink save, adjust overmastery stats and Mastery Points, edit existing stackable item quantities, and add Sigils, Wrightstones, or ER summons. Then download a verified copy.': ['Relinkのセーブデータを読み込み、オーバーマスタリーやマスタリーポイント、所持アイテムの数量を調整し、ジーン、加護、ERの召喚石を追加できます。検証済みのコピーをダウンロードしてください。', '读取 Relink 存档，调整角色强化属性、精通点数和已有物品数量，并添加因子、辉石或 ER 召唤石。然后下载经过验证的副本。', '讀取 Relink 存檔，調整角色強化屬性、精通點數與已有物品數量，並新增因子、輝石或 ER 召喚石。然後下載經過驗證的副本。'],
  'Read a Relink save, adjust overmastery stats and Mastery Points, add Sigils and Wrightstones, remove unassigned Sigils or inactive Wrightstones, or choose items by name from the catalog. Then download a verified copy.': ['Relinkのセーブデータを読み込み、オーバーマスタリーやマスタリーポイントを調整したり、ジーンや加護を追加・削除したり、カタログからアイテムを選択したりできます。検証済みのコピーをダウンロードしてください。', '读取 Relink 存档，调整角色强化属性和精通点数，添加或移除因子与辉石，也可从目录按名称选择物品。然后下载经过验证的副本。', '讀取 Relink 存檔，調整角色強化屬性與精通點數，新增或移除因子與輝石，也可從目錄依名稱選擇物品。然後下載經過驗證的副本。'],
  'Files stay on this device': ['ファイルはこの端末内に保存されます', '文件保留在此设备上', '檔案會保留在此裝置上'],
  'Original save stays untouched': ['元のセーブデータは変更されません', '原始存档不会被修改', '原始存檔不會被修改'],
  'Mastery Points, Sigils and Wrightstones': ['マスタリーポイント、ジーン、加護', '精通点数、因子与辉石', '精通點數、因子與輝石'],
  'Mastery Points, Sigils, Wrightstones, and Summons': ['マスタリーポイント、ジーン、加護、召喚石', '精通点数、因子、辉石和召唤石', '精通點數、因子、輝石與召喚石'],
  'Choose save file': ['セーブファイルを選択', '选择存档文件', '選擇存檔檔案'],
  'Choose or drop a save file': ['セーブファイルを選択またはドロップ', '选择或拖放存档文件', '選擇或拖放存檔檔案'],
  'Drop your save here': ['セーブをここにドロップ', '将存档拖放到此处', '將存檔拖放到此處'],
  'A readable': ['読み込み可能な', '可读取的', '可讀取的'],
  'save file': ['セーブファイル', '存档文件', '存檔檔案'],
  'or browse files': ['またはファイルを参照', '或浏览文件', '或瀏覽檔案'],
  'Private by design': ['プライバシーを重視', '隐私优先设计', '以隱私為設計核心'],
  'The save is parsed and edited locally; nothing is uploaded.': ['セーブデータは端末内で解析・編集され、アップロードされません。', '存档只在本地解析和编辑，不会上传。', '存檔只會在本機解析與編輯，不會上傳。'],
  'Save format reference': ['セーブ形式の資料', '存档格式参考', '存檔格式參考'],
  'Save format reference ↗': ['セーブ形式の資料 ↗', '存档格式参考 ↗', '存檔格式參考 ↗'],
  'Sigils': ['ジーン', '因子', '因子'],
  'Wrightstones': ['加護', '辉石', '輝石'],
  Summons: ['召喚石', '召唤石', '召喚石'],
  'ENDLESS RAGNAROK': ['エンドレスラグナロク', '无尽黄昏', '無盡黃昏'],
  'Add summon stones.': ['召喚石を追加。', '添加召唤石。', '新增召喚石。'],
  'Choose a summon, then select both traits and levels from that stone’s cataloged natural roll pools. New stones use empty save slots. Export verifies the new record and checksum.': ['召喚石を選び、その石の自然な抽選候補にある特性とレベルを選択します。新しい石は空きスロットに保存されます。出力時に新しい記録とチェックサムを検証します。', '选择召唤石，再从该石已收录的自然掉落词条池中选择词条和等级。新召唤石使用空存档槽位。导出时会验证新记录和校验和。', '選擇召喚石，再從該石已收錄的自然掉落詞條池中選擇詞條與等級。新召喚石使用空存檔欄位。匯出時會驗證新紀錄與檢查碼。'],
  'SUMMON CATALOG': ['召喚石カタログ', '召唤石目录', '召喚石目錄'],
  'Tier I': ['ティア I', 'I 级', 'I 級'],
  'Tier II': ['ティア II', 'II 级', 'II 級'],
  'Tier III': ['ティア III', 'III 级', 'III 級'],
  'Create a summon': ['召喚石を作成', '创建召唤石', '建立召喚石'],
  'Trait and level options are limited to this summon’s cataloged natural roll pools. Field 1460 is a raw per-summon value; its meaning and valid in-game values are unconfirmed. Observed saves contain 0, 2, and 6.': ['特性とレベルは、この召喚石の自然な抽選候補から選択できます。フィールド1460は召喚石ごとの生値です。意味とゲーム内で有効な値は未確認で、保存データでは0、2、6が確認されています。', '词条和等级仅限该召唤石已收录的自然掉落候选。存档字段 1460 是每块召唤石的原始值；其含义和游戏内有效值尚未确认，已有存档中观察到 0、2、6。', '詞條與等級僅限該召喚石已收錄的自然掉落候選。存檔欄位 1460 是每顆召喚石的原始值；其含義與遊戲內有效值尚未確認，已觀察到的存檔值有 0、2、6。'],
  'This save registers summon types added in Ver. 2.1.1. They are shown by name, but their roll pools are not cataloged yet, so they cannot be created here.': ['このセーブにはVer. 2.1.1で追加された召喚石の種類が登録されています。名前は表示されますが、抽選候補がまだカタログにないため、ここでは作成できません。', '此存档登记了 Ver. 2.1.1 新增的召唤石类型。它们会显示名称，但其掉落候选尚未收录，因此无法在此创建。', '此存檔登記了 Ver. 2.1.1 新增的召喚石類型。它們會顯示名稱，但其掉落候選尚未收錄，因此無法在此建立。'],
  'Search summon names or hashes': ['召喚石の名前やハッシュを検索', '搜索召唤石名称或哈希', '搜尋召喚石名稱或雜湊'],
  'No matching summons': ['一致する召喚石はありません', '没有匹配的召唤石', '沒有符合的召喚石'],
  'SUMMON TYPE': ['召喚石の種類', '召唤石类型', '召喚石類型'],
  'MAIN TRAIT': ['主特性', '主词条', '主詞條'],
  'MAIN LEVEL': ['主特性レベル', '主词条等级', '主詞條等級'],
  'EQUIP BONUS': ['装備効果', '装备加成', '裝備加成'],
  'BONUS LEVEL': ['効果レベル', '加成等级', '加成等級'],
  'Add summon': ['召喚石を追加', '添加召唤石', '新增召喚石'],
  'OWNED SUMMONS': ['所持している召喚石', '已有召唤石', '已有召喚石'],
  'Recent stones': ['最近の召喚石', '最近的召唤石', '最近的召喚石'],
  'No summon stones in this save yet.': ['このセーブにはまだ召喚石がありません。', '此存档中还没有召唤石。', '此存檔中尚無召喚石。'],
  'PENDING ADDITIONS': ['追加予定', '待添加', '待新增'],
  'No summon additions queued.': ['追加予定の召喚石はありません。', '没有待添加的召唤石。', '沒有待新增的召喚石。'],
  'Remove queued summon': ['追加予定の召喚石を削除', '移除待添加的召唤石', '移除待新增的召喚石'],
  'Summons are not unlocked in this save.': ['このセーブでは召喚が解放されていません。', '此存档尚未解锁召唤。', '此存檔尚未解鎖召喚。'],
  'Obtain your first summon in Endless Ragnarok, then reopen the save.': ['エンドレスラグナロクで最初の召喚石を入手してから、セーブを開き直してください。', '在无尽黄昏中获得首个召唤石后重新打开存档。', '在無盡黃昏中取得首個召喚石後重新開啟存檔。'],
  'Summon creation is unavailable for this save.': ['このセーブでは召喚石を作成できません。', '此存档无法创建召唤石。', '此存檔無法建立召喚石。'],
  'This save has no Endless Ragnarok summon records.': ['このセーブにエンドレスラグナロクの召喚石記録がありません。', '此存档中没有无尽黄昏召唤石记录。', '此存檔中沒有無盡黃昏召喚石紀錄。'],
  'The summon counter or unlock flag is missing or ambiguous.': ['召喚石カウンターまたは解放フラグがないか、特定できません。', '召唤石计数器或解锁标记缺失或不明确。', '召喚石計數器或解鎖標記缺少或不明確。'],
  'The summon type registration table is incomplete or ambiguous.': ['召喚石の種類登録データが不完全か、特定できません。', '召唤石类型登记表不完整或不明确。', '召喚石類型登記表不完整或不明確。'],
  'The summon type registration table is missing.': ['召喚石の種類登録データがありません。', '缺少召唤石类型登记表。', '缺少召喚石類型登記表。'],
  'The summon slot records are missing or ambiguous.': ['召喚石スロット記録がないか、特定できません。', '召唤石槽位记录缺失或不明确。', '召喚石欄位紀錄缺少或不明確。'],
  'The summon inventory contains an incomplete or duplicate slot.': ['召喚石所持品に不完全または重複したスロットがあります。', '召唤石背包中有不完整或重复的槽位。', '召喚石背包中有不完整或重複的欄位。'],
  'The summon slot counter is lower than an occupied slot ID.': ['召喚石カウンターが所持スロットIDより小さい値です。', '召唤石计数器小于已占用的槽位 ID。', '召喚石計數器小於已佔用的欄位 ID。'],
  'The selected summon trait, bonus, or level is outside its cataloged roll pool.': ['選択した召喚石の特性、装備効果、またはレベルはカタログの候補外です。', '所选召唤石词条、装备加成或等级不在目录掉落池中。', '所選召喚石詞條、裝備加成或等級不在目錄掉落池中。'],
  'The selected summon trait or level is outside its catalog, or the attached bonus is invalid.': ['選択した召喚石の主特性またはレベルがカタログ外か、装備効果が無効です。', '所选召唤石主词条或等级不在目录中，或装备加成无效。', '所選召喚石主詞條或等級不在目錄中，或裝備加成無效。'],
  'Field 1460 must be an unsigned 32-bit integer. Its in-game meaning and valid values are unconfirmed.': ['フィールド1460は符号なし32ビット整数で入力してください。ゲーム内での意味と有効な値は未確認です。', '字段 1460 必须是无符号 32 位整数。其游戏内含义和有效值尚未确认。', '欄位 1460 必須是無號 32 位整數。其遊戲內含義與有效值尚未確認。'],
  'Choose a cataloged summon, trait, bonus, and levels.': ['カタログにある召喚石、特性、装備効果、レベルを選択してください。', '请选择目录中的召唤石、词条、装备加成和等级。', '請選擇目錄中的召喚石、詞條、裝備加成與等級。'],
  'This summon type is not registered in the save catalog.': ['この召喚石の種類はセーブデータのカタログに登録されていません。', '此召唤石类型未登记在存档目录中。', '此召喚石類型未登記在存檔目錄中。'],
  'Unknown summon': ['不明な召喚石', '未知召唤石', '未知召喚石'],
  'Unknown bonus': ['不明な装備効果', '未知装备加成', '未知裝備加成'],
  'fixed roll': ['固定効果', '固定词条', '固定詞條'],
  max: ['最大', '最大', '最大'],
  Slot: ['スロット', '槽位', '欄位'],
  Rank: ['ランク', '阶级', '階級'],
  'Field 1460': ['フィールド1460', '字段 1460', '欄位 1460'],
  owned: ['所持', '已有', '已有'],
  empty: ['空き', '空闲', '空閒'],
  queued: ['追加予定', '待添加', '待新增'],
  'Search item names, traits, or slot ID': ['アイテム名、特性、スロットIDを検索', '搜索物品名称、词条或槽位 ID', '搜尋物品名稱、詞條或欄位 ID'],
  'Create from item catalog': ['アイテムカタログから作成', '从物品目录创建', '從物品目錄建立'],
  'Search first trait': ['第1特性で検索', '搜索第一词条', '搜尋第一詞條'],
  'Search second trait': ['第2特性で検索', '搜索第二词条', '搜尋第二詞條'],
  'Search by first trait. Use the second-trait search to filter its options.': ['第1特性で検索できます。第2特性の検索欄で選択肢を絞り込めます。', '可按第一词条搜索。使用第二词条搜索可筛选其下拉选项。', '可依第一詞條搜尋。使用第二詞條搜尋可篩選其下拉選項。'],
  'No Sigils match this search.': ['一致するジーンはありません。', '没有符合条件的因子。', '沒有符合條件的因子。'],
  'Current selection': ['現在の選択', '当前选择', '目前選擇'],
  'Type to search Sigils': ['検索してジーンを選択', '输入搜索因子', '輸入搜尋因子'],
  'The item catalog is unavailable.': ['アイテムカタログを利用できません。', '物品目录不可用。', '物品目錄無法使用。'],
  'Choose a': ['選択：', '选择：', '選擇：'],
  'SECONDARY TRAIT': ['第2特性', '副词条', '副詞條'],
  'ADDITIONAL TRAIT 1': ['追加特性 1', '额外词条 1', '額外詞條 1'],
  'ADDITIONAL TRAIT 2': ['追加特性 2', '额外词条 2', '額外詞條 2'],
  'No additional trait': ['追加特性なし', '无额外词条', '無額外詞條'],
  'Optional': ['任意', '选填', '選填'],
  'SIGIL TYPE': ['ジーンの種類', '因子类型', '因子類型'],
  'WRIGHTSTONE TYPE': ['加護の種類', '辉石类型', '輝石類型'],
  QUANTITY: ['個数', '数量', '數量'],
  'SIGIL LEVEL': ['ジーンレベル', '因子等级', '因子等級'],
  'Sets the Sigil and all its trait levels.': ['ジーンとすべての特性のレベルを設定します。', '同时设置因子等级和所有词条等级。', '同時設定因子等級與所有詞條等級。'],
  'PRIMARY TRAIT': ['主特性', '主词条', '主詞條'],
  'PRIMARY TRAIT ·': ['主特性 ·', '主词条 ·', '主詞條 ·'],
  'Choose an item to see its primary trait': ['アイテムを選ぶと主特性が表示されます', '选择物品后显示主词条', '選擇物品後顯示主詞條'],
  'LEVEL 1': ['レベル 1', '等级 1', '等級 1'],
  'LEVEL 2': ['レベル 2', '等级 2', '等級 2'],
  'LEVEL 3': ['レベル 3', '等级 3', '等級 3'],
  'Add Sigil': ['ジーンを追加', '添加因子', '新增因子'],
  'Add Wrightstone': ['加護を追加', '添加辉石', '新增輝石'],
  'BAG INVENTORY': ['所持品', '背包物品', '背包物品'],
  'Add Sigils and Wrightstones.': ['ジーンと加護を追加。', '添加因子与辉石。', '新增因子與輝石。'],
  'Edit Sigils and Wrightstones.': ['ジーンと加護を編集。', '编辑因子与辉石。', '編輯因子與輝石。'],
  'Copy an entry, remove an unassigned Sigil or inactive Wrightstone, or choose one by name from the catalog. Hashes are filled in for you. Export verifies the changed records and checksum before download.': ['所持品を複製するか、未割り当てのジーンまたは無効状態の加護を削除するか、カタログから選択できます。ハッシュは自動入力され、ダウンロード前に変更レコードとチェックサムを検証します。', '复制已有物品、移除未分配的因子或未激活的辉石，或从目录按名称选择。哈希会自动填入，导出前会验证更改的记录和校验和。', '複製已有物品、移除未指派的因子或未啟用的輝石，或從目錄依名稱選擇。雜湊值會自動填入，下載前會驗證變更紀錄與檢查碼。'],
  'Copy an owned entry, delete unassigned Sigils or inactive Wrightstones, or choose one by name from the catalog. New copies go into an empty slot and are left unassigned.': ['所持品を複製するか、未割り当てのジーンまたは無効状態の加護を削除するか、カタログから選択できます。複製は空きスロットに入り、割り当てられません。', '复制已有物品、删除未分配的因子或未激活的辉石，或从目录按名称选择。副本会放入空槽位且不分配给角色。', '複製已有物品、刪除未指派的因子或未啟用的輝石，或從目錄依名稱選擇。副本會放入空欄位且不會指派給角色。'],
  'PENDING CHANGES': ['保留中の変更', '待处理更改', '待處理變更'],
  'Check producibility': ['ゲーム内での入手可否を確認', '检查游戏内可产出性', '檢查遊戲內可產出性'],
  'Optional check against known game data. Incomplete rules show Needs review; edits and downloads remain available.': ['既知のゲームデータと照合する任意チェックです。未確認のルールは「要確認」と表示し、編集やダウンロードは引き続き利用できます。', '可选检查已知游戏数据。规则不完整时会显示“需要复核”；仍可编辑和下载。', '可選檢查已知遊戲資料。規則不完整時會顯示「需要複核」；仍可編輯與下載。'],
  'Matches catalog rules': ['カタログ上のルールと一致', '符合目录中的规则', '符合目錄中的規則'],
  'Known conflict': ['既知の不一致', '已知冲突', '已知衝突'],
  'Needs review': ['要確認', '需要复核', '需要複核'],
  'Checks run': ['確認した件数', '已检查', '已檢查'],
  'Catalog matches': ['カタログとの一致', '符合目录', '符合目錄'],
  'Known conflicts': ['既知の不一致', '已知冲突', '已知衝突'],
  'Selectable + Sigils allow every cataloged trait as a candidate. Use the queue check for combinations outside their natural drop pool.': ['選択式の+ジーンでは、候補としてカタログ内の全特性を選べます。自然抽選プール外の組み合わせは追加予定リストで確認できます。', '可选副词条的 + 因子允许选择目录中的所有词条作为候选。自然掉落池之外的组合可在待添加列表中检查。', '可選副詞條的 + 因子允許選擇目錄中的所有詞條作為候選。自然掉落池之外的組合可在待新增清單中檢查。'],
  'Select named items and traits, then use the optional queue check to review producibility.': ['アイテムと特性を選び、追加予定のアイテムで入手可否を任意確認できます。', '选择物品和词条后，可在待添加列表中选择性检查其可产出性。', '選擇物品與詞條後，可在待新增清單中選擇性檢查其可產出性。'],
  'The item type is not a Sigil or Wrightstone.': ['アイテムの種類がジーンまたは加護ではありません。', '物品类型不是因子或辉石。', '物品類型不是因子或輝石。'],
  'The item hash is outside the save field’s unsigned 32-bit range.': ['アイテムのハッシュがセーブ項目の符号なし32ビット範囲外です。', '物品哈希超出存档字段的无符号 32 位范围。', '物品雜湊超出存檔欄位的無號 32 位範圍。'],
  'The item hash is not in the current catalog.': ['アイテムのハッシュが現在のカタログにありません。', '物品哈希不在当前目录中。', '物品雜湊不在目前目錄中。'],
  'The item has incomplete trait lanes.': ['特性スロットが不完全です。', '词条槽位不完整。', '詞條欄位不完整。'],
  'A trait hash and level do not form a valid saved lane.': ['特性ハッシュとレベルの組み合わせがセーブ形式として無効です。', '词条哈希与等级不符合有效的存档槽位格式。', '詞條雜湊與等級不符合有效的存檔欄位格式。'],
  'A Wrightstone trait level exceeds its 20/15/10 lane cap.': ['加護の特性レベルがスロット上限の20/15/10を超えています。', '辉石词条等级超过 20/15/10 槽位上限。', '輝石詞條等級超過 20/15/10 欄位上限。'],
  'The primary trait lane is empty.': ['主特性スロットが空です。', '主词条槽位为空。', '主詞條欄位為空。'],
  'The primary trait does not match the selected item type.': ['主特性が選択したアイテム種類と一致しません。', '主词条与所选物品类型不匹配。', '主詞條與所選物品類型不符。'],
  'A Wrightstone trait is not in the current trait catalog.': ['加護の特性が現在の特性カタログにありません。', '辉石词条不在当前词条目录中。', '輝石詞條不在目前詞條目錄中。'],
  'The primary trait and 20/15/10 lane caps match; Wrightstone bonus-trait roll pools are not fully cataloged.': ['主特性と20/15/10のスロット上限は一致しますが、加護の追加特性抽選プールは未網羅です。', '主词条和 20/15/10 槽位上限符合已知规则；辉石附加词条池尚未完整收录。', '主詞條與 20/15/10 欄位上限符合已知規則；輝石附加詞條池尚未完整收錄。'],
  'The Sigil level is outside the supported 1–15 range.': ['ジーンレベルが対応範囲の1～15を外れています。', '因子等级超出支持的 1–15 范围。', '因子等級超出支援的 1–15 範圍。'],
  'A + Sigil cannot be below level 11; synthesis starts at 11.': ['+付きジーンはレベル11未満にできません。合成結果はレベル11から始まります。', '+ 因子等级不能低于 11；合成结果从 11 级开始。', '+ 因子等級不能低於 11；合成結果從 11 級開始。'],
  'A Sigil trait level is outside the supported 1–15 range.': ['ジーンの特性レベルが対応範囲の1～15を外れています。', '因子词条等级超出支持的 1–15 范围。', '因子詞條等級超出支援的 1–15 範圍。'],
  'A Sigil trait is not in the current trait catalog.': ['ジーンの特性が現在の特性カタログにありません。', '因子词条不在当前词条目录中。', '因子詞條不在目前詞條目錄中。'],
  'The Sigil level and trait levels differ; this combination is not covered by the current rules.': ['ジーン本体と特性のレベルが異なります。この組み合わせは現在のルール資料では確認できません。', '因子等级与词条等级不同；当前规则资料无法确认此组合。', '因子等級與詞條等級不同；目前規則資料無法確認此組合。'],
  'This Sigil requires its cataloged fixed secondary trait.': ['このジーンにはカタログに記載された固定の副特性が必要です。', '此因子需要使用目录中记载的固定副词条。', '此因子需要使用目錄中記載的固定副詞條。'],
  'The Sigil matches a cataloged fixed-trait pattern.': ['ジーンがカタログ上の固定特性パターンと一致します。', '因子符合目录中的固定词条组合。', '因子符合目錄中的固定詞條組合。'],
  'The trait pair and Sigil type match a cataloged Sigil Synthesis route.': ['特性の組み合わせとジーンの種類がカタログ上のジーン合成経路と一致します。', '词条组合和因子类型符合目录中已收录的因子合成路径。', '詞條組合與因子類型符合目錄中已收錄的因子合成途徑。'],
  'Ver. 2.1.1 changed how Sigil Synthesis picks traits, and the English and Japanese notes describe the rule differently. Cataloged synthesis inputs carry this trait pair only together, so whether synthesis can still create it is unconfirmed. Sigils synthesized before Ver. 2.1.1 may have it.': ['Ver. 2.1.1でジーン合成の特性の抽選方法が変わりましたが、英語版と日本語版の告知でルールの説明が異なります。カタログ上の合成素材では、この特性の組み合わせは常に同じジーンに付いているため、現在も合成で作れるかは未確認です。Ver. 2.1.1より前に合成したジーンには、この組み合わせが付いている場合があります。', 'Ver. 2.1.1 调整了因子合成抽取词条的方式，但英文与日文公告对规则的描述不同。已收录的合成素材中，这对词条只会出现在同一个因子上，因此目前能否通过合成获得尚未确认。Ver. 2.1.1 之前合成的因子可能带有这对词条。', 'Ver. 2.1.1 調整了因子合成抽取詞條的方式，但英文與日文公告對規則的描述不同。已收錄的合成素材中，這對詞條只會出現在同一個因子上，因此目前能否透過合成取得尚未確認。Ver. 2.1.1 之前合成的因子可能帶有這對詞條。'],
  'This Sigil requires a secondary trait.': ['このジーンには副特性が必要です。', '此因子需要副词条。', '此因子需要副詞條。'],
  'The trait pair matches a cataloged natural Sigil roll pool.': ['特性の組み合わせがカタログ上の自然抽選プールと一致します。', '词条组合符合目录中的自然掉落池。', '詞條組合符合目錄中的自然掉落池。'],
  'This secondary trait is outside the natural roll pool; a Sigil Synthesis route is not confirmed.': ['この副特性は自然抽選プール外です。ジーン合成で入手できるかは未確認です。', '此副词条不在自然掉落池中；尚未确认能否通过因子合成获得。', '此副詞條不在自然掉落池中；尚未確認能否透過因子合成取得。'],
  'This Sigil type has no secondary trait slot.': ['この種類のジーンには副特性スロットがありません。', '此类因子没有副词条槽位。', '此類因子沒有副詞條欄位。'],
  'The Sigil matches a cataloged single-trait pattern.': ['ジーンがカタログ上の単一特性パターンと一致します。', '因子符合目录中的单词条组合。', '因子符合目錄中的單詞條組合。'],
  'The summon type is not in the current natural-roll catalog.': ['召喚石の種類が現在の自然抽選カタログにありません。', '召唤石类型不在当前自然掉落目录中。', '召喚石類型不在目前自然掉落目錄中。'],
  'The summon type hash is outside the save field’s unsigned 32-bit range.': ['召喚石の種類ハッシュがセーブ項目の符号なし32ビット範囲外です。', '召唤石类型哈希超出存档字段的无符号 32 位范围。', '召喚石類型雜湊超出存檔欄位的無號 32 位範圍。'],
  'A summon trait hash is outside the save field’s unsigned 32-bit range.': ['召喚石の特性ハッシュがセーブ項目の符号なし32ビット範囲外です。', '召唤石词条哈希超出存档字段的无符号 32 位范围。', '召喚石詞條雜湊超出存檔欄位的無號 32 位範圍。'],
  'The summon main trait or level is outside its cataloged natural roll pool.': ['召喚石の主特性またはレベルがカタログ上の自然抽選プール外です。', '召唤石主词条或等级不在目录中的自然掉落池内。', '召喚石主詞條或等級不在目錄中的自然掉落池內。'],
  'The summon equip bonus or level is outside its cataloged natural roll pool.': ['召喚石の装備ボーナスまたはレベルがカタログ上の自然抽選プール外です。', '召唤石装备加成或等级不在目录中的自然掉落池内。', '召喚石裝備加成或等級不在目錄中的自然掉落池內。'],
  'Field 1460 is outside the save field’s unsigned 32-bit range.': ['フィールド1460がセーブ項目の符号なし32ビット範囲外です。', '字段 1460 超出存档字段的无符号 32 位范围。', '欄位 1460 超出存檔欄位的無號 32 位範圍。'],
  'The summon traits match cataloged natural rolls; its reward route and field 1460 are not fully verified.': ['召喚石の特性はカタログ上の自然抽選と一致しますが、入手経路とフィールド1460は未検証です。', '召唤石词条符合目录中的自然掉落组合，但其奖励来源和字段 1460 尚未完全验证。', '召喚石詞條符合目錄中的自然掉落組合，但其獎勵來源與欄位 1460 尚未完全驗證。'],
  'This item cannot be safely removed.': ['このアイテムは安全に削除できません。', '无法安全移除此物品。', '無法安全移除此物品。'],
  'Remove queued item': ['追加予定のアイテムを削除', '移除待添加物品', '移除待新增物品'],
  'No bag additions queued.': ['追加するアイテムはありません。', '没有待添加的物品。', '沒有待新增的物品。'],
  'No bag changes queued.': ['所持品の変更はありません。', '没有待处理的背包更改。', '沒有待處理的背包變更。'],
  'Remove from bag': ['所持品から削除', '从背包移除', '從背包移除'],
  'Delete': ['削除', '删除', '刪除'],
  Undo: ['元に戻す', '撤销', '復原'],
  'Undo item removal': ['アイテム削除を元に戻す', '撤销移除物品', '復原物品移除'],
  'Only unassigned Sigils can be deleted.': ['未割り当てのジーンのみ削除できます。', '只能删除未分配的因子。', '只能刪除未指派的因子。'],
  'Only inactive Wrightstones can be deleted.': ['無効状態の加護のみ削除できます。', '只能删除未激活的辉石。', '只能刪除未啟用的輝石。'],
  'queued for removal': ['削除予定', '待移除', '待移除'],
  'active in source': ['元データで有効', '源数据中已激活', '來源資料中已啟用'],
  'fixed secondary': ['固定の第2特性', '固定副词条', '固定副詞條'],
  'selectable secondary': ['選択可能な第2特性', '可选副词条', '可選副詞條'],
  'Uncatalogued trait': ['未登録の特性', '未收录词条', '未收錄詞條'],
  'Uncatalogued Sigil': ['未登録のジーン', '目录中未收录的因子', '目錄中未收錄的因子'],
  'Uncatalogued Wrightstone': ['未登録の加護', '目录中未收录的辉石', '目錄中未收錄的輝石'],
  'Uncatalogued item': ['未登録のアイテム', '目录中未收录的物品', '目錄中未收錄的物品'],
  'OVERMASTERY SLOT': ['オーバーマスタリー枠', '角色强化槽位', '角色強化欄位'],
  Unavailable: ['利用不可', '不可用', '無法使用'],
  'The paired save fields are incomplete.': ['対応するセーブデータの項目が不足しています。', '配对的存档字段不完整。', '配對的存檔欄位不完整。'],
  'Open slot': ['空きスロット', '空槽位', '空欄位'],
  'Choose a stat to fill this slot.': ['能力を選んでスロットを埋めてください。', '选择属性以填入此槽位。', '選擇屬性以填入此欄位。'],
  'Unknown stat': ['不明な能力', '未知属性', '未知屬性'],
  'stored ID': ['保存ID', '已存储 ID', '已儲存 ID'],
  'Community raw override': ['コミュニティ独自の生値設定', '社区原始值覆盖', '社群原始值覆寫'],
  STAT: ['能力', '属性', '屬性'],
  LEVEL: ['レベル', '等级', '等級'],
  Standard: ['標準', '标准', '標準'],
  'Compatibility ID': ['互換ID', '兼容 ID', '相容 ID'],
  'Unrecognized existing stat': ['認識できない既存能力', '未识别的现有属性', '未識別的現有屬性'],
  preserved: ['保持', '保留', '保留'],
  'Invalid stored level': ['保存レベルが無効', '已存储等级无效', '已儲存等級無效'],
  'Empty slot': ['空きスロット', '空槽位', '空欄位'],
  'Community raw preset': ['コミュニティ原始値プリセット', '社区原始值预设', '社群原始值預設'],
  'Choose a stat and level': ['能力とレベルを選択', '选择属性和等级', '選擇屬性與等級'],
  Edited: ['編集済み', '已编辑', '已編輯'],
  'Clear slot': ['スロットを空にする', '清空槽位', '清空欄位'],
  'Download edited save': ['編集済みセーブをダウンロード', '下载已编辑的存档', '下載已編輯的存檔'],
  'No changes to download': ['ダウンロードする変更はありません', '没有可下载的更改', '沒有可下載的變更'],
  'Checksum needs review': ['チェックサムの確認が必要', '需要检查校验和', '需要檢查檢查碼'],
  'LOADED SAVE': ['読み込み済みセーブ', '已加载存档', '已載入存檔'],
  'Save data v': ['セーブデータ バージョン ', '存档数据版本 ', '存檔資料版本 '],
  characters: ['人のキャラクター', '名角色', '名角色'],
  'Checksum verified': ['チェックサム検証済み', '校验和已验证', '檢查碼已驗證'],
  'Checksum mismatch': ['チェックサム不一致', '校验和不匹配', '檢查碼不符'],
  'Open another': ['別のファイルを開く', '打开其他存档', '開啟其他存檔'],
  'This save’s checksum does not match.': ['このセーブデータのチェックサムが一致しません。', '此存档的校验和不匹配。', '此存檔的檢查碼不符。'],
  'Editing is disabled so the browser will not make a damaged file worse. Re-export a clean save and try again.': ['破損を防ぐため編集を無効にしました。正常なセーブデータを再度エクスポートしてからお試しください。', '为避免进一步损坏文件，编辑已停用。请重新导出正常存档后再试。', '為避免檔案進一步損壞，已停用編輯。請重新匯出正常存檔後再試。'],
  'Save editor tools': ['セーブ編集ツール', '存档编辑工具', '存檔編輯工具'],
  Overmastery: ['オーバーマスタリー', '角色强化', '角色強化'],
  'Bag items': ['所持品', '背包物品', '背包物品'],
  'CHARACTER ROSTER': ['キャラクター一覧', '角色列表', '角色清單'],
  Characters: ['キャラクター', '角色', '角色'],
  'Find a character': ['キャラクターを検索', '搜索角色', '搜尋角色'],
  'No matching characters.': ['該当するキャラクターがいません。', '没有匹配的角色。', '沒有符合條件的角色。'],
  'No supported characters found.': ['対応しているキャラクターが見つかりません。', '未找到已识别的角色。', '找不到已識別的角色。'],
  'Select a character to edit their save slots.': ['キャラクターを選んでセーブスロットを編集してください。', '选择角色以编辑其存档槽位。', '選擇角色以編輯其存檔欄位。'],
  'SAVED CHARACTER': ['保存キャラクター', '已保存角色', '已儲存角色'],
  UNIT: ['ユニット', '单位', '單位'],
  'Set all four saved slots. The 0x03FF community preset is experimental.': ['保存済みの4つのスロットを設定します。0x03FFのコミュニティプリセットは実験的な機能です。', '设置全部四个已保存槽位。0x03FF 社区预设为实验性功能。', '設定全部四個已儲存欄位。0x03FF 社群預設為實驗性功能。'],
  'This unit is not mapped as a playable character.': ['このユニットはプレイアブルキャラクターとして登録されていません。', '此单位未映射为可操作角色。', '此單位未對應為可操作角色。'],
  'Its saved overmastery slots are read-only.': ['保存されたオーバーマスタリー枠は読み取り専用です。', '其已保存的角色强化槽位为只读。', '其已儲存的角色強化欄位為唯讀。'],
  'Some slots are read-only.': ['読み取り専用のスロットがあります。', '部分槽位为只读。', '部分欄位為唯讀。'],
  'One or more attribute/level pairs are missing or ambiguous in this save.': ['このセーブデータでは、能力とレベルの組み合わせが不足または不明確です。', '此存档中的一个或多个属性/等级字段缺失或不明确。', '此存檔中的一個或多個屬性／等級欄位缺漏或不明確。'],
  'Select a character': ['キャラクターを選択', '选择角色', '選擇角色'],
  'Choose a row from the roster to inspect its overmastery slots.': ['一覧からキャラクターを選び、オーバーマスタリー枠を確認してください。', '从列表中选择角色以查看其强化槽位。', '從清單中選擇角色以檢視其強化欄位。'],
  'No overmastery edits': ['オーバーマスタリーの編集なし', '没有角色强化更改', '沒有角色強化變更'],
  'Reset edits': ['編集をリセット', '重置更改', '重設變更'],
  'All edits reset.': ['すべての編集をリセットしました。', '已重置所有更改。', '已重設所有變更。'],
  'Export creates a new file. Keep your original save as a backup until the game loads the edited copy.': ['エクスポートすると新しいファイルが作成されます。ゲームで編集済みファイルを読み込めるまで、元のセーブデータをバックアップとして保管してください。', '导出会创建新文件。确认游戏能读取编辑后的存档前，请保留原始存档备份。', '匯出會建立新檔案。確認遊戲能讀取編輯後的存檔前，請保留原始存檔備份。'],
  'Slot counter or serial records are ambiguous.': ['スロット数またはシリアル番号の記録が不明確です。', '槽位计数器或序列号记录不明确。', '欄位計數器或序號紀錄不明確。'],
  'This item type is read-only for this save.': ['このセーブデータでは、この種類のアイテムは読み取り専用です。', '此存档中的该物品类型为只读。', '此存檔中的此物品類型為唯讀。'],
  'Adding copies is disabled for this item type in this save.': ['このセーブデータでは、この種類のアイテムを複製できません。', '此存档中无法复制此类物品。', '此存檔中無法複製此類物品。'],
  'Attribute field is missing, duplicated, or not scalar.': ['能力フィールドが見つからないか、重複しているか、単一の値ではありません。', '属性字段缺失、重复或不是单值。', '屬性欄位缺漏、重複或不是單一值。'],
  'Level field is missing, duplicated, or not scalar.': ['レベルフィールドが見つからないか、重複しているか、単一の値ではありません。', '等级字段缺失、重复或不是单值。', '等級欄位缺漏、重複或不是單一值。'],
  'Community raw override 0x03FF; behavior can vary by game version.': ['コミュニティ独自の生値設定 0x03FF。動作はゲームバージョンによって異なる場合があります。', '社区原始值覆盖 0x03FF；效果可能因游戏版本而异。', '社群原始值覆寫 0x03FF；效果可能因遊戲版本而異。'],
  'Existing compatibility hash': ['既存の互換ハッシュ', '现有兼容哈希', '現有相容雜湊值'],
  'Choose an owned entry to add a matching copy. New copies go into an existing empty slot and are left unassigned.': ['所持しているアイテムを選ぶと同じものを追加できます。複製は既存の空きスロットに入り、装備先は設定されません。', '选择已有物品即可添加相同副本。副本会放入现有空槽位且不分配给角色。', '選擇已有物品即可新增相同副本。副本會放入現有空欄位且不會指派給角色。'],
  'Add copy': ['複製を追加', '添加副本', '新增副本'],
  'No matching bag entries.': ['該当する所持品はありません。', '没有匹配的背包物品。', '沒有符合條件的背包物品。'],
  'Refine the item name or trait search to narrow the list.': ['アイテム名または特性で検索し、一覧を絞り込んでください。', '使用物品名称或词条搜索以缩小列表范围。', '使用物品名稱或詞條搜尋以縮小清單範圍。'],
  'Level': ['レベル', '等级', '等級'],
  'No trait values recognized': ['認識された特性値はありません', '没有可识别的词条值', '沒有可識別的詞條值'],
  'assigned in source': ['元データで割り当て済み', '源物品已分配', '來源物品已指派'],
  'bag item': ['所持品', '背包物品', '背包物品'],
  'Community raw override · 0x03FF': ['コミュニティ独自の生値設定 · 0x03FF', '社区原始值覆盖 · 0x03FF', '社群原始值覆寫 · 0x03FF'],
  'The save slot is incomplete.': ['セーブスロットが不完全です。', '存档槽位不完整。', '存檔欄位不完整。'],
  'This file is too small to be a Relink save.': ['Relinkのセーブデータとしてはファイルサイズが小さすぎます。', '此文件过小，不是有效的 Relink 存档。', '此檔案太小，不是有效的 Relink 存檔。'],
  'No character records were found. This save format or game version may not be supported.': ['キャラクターの記録が見つかりません。このセーブ形式またはゲームバージョンには対応していない可能性があります。', '未找到角色记录。可能不支持此存档格式或游戏版本。', '找不到角色紀錄。可能不支援此存檔格式或遊戲版本。'],
  'Duplicate character records were found; editing is disabled because slot ownership is ambiguous.': ['キャラクター記録が重複しています。スロットの所有者を特定できないため、編集を無効にしました。', '发现重复的角色记录；由于无法确定槽位归属，编辑已停用。', '發現重複的角色紀錄；由於無法確定欄位歸屬，已停用編輯。'],
  'The save hash seed could not be identified unambiguously; editing is disabled for safety.': ['セーブのハッシュシードを特定できません。安全のため編集を無効にしました。', '无法明确识别存档哈希种子；为确保安全，编辑已停用。', '無法明確識別存檔雜湊種子；為確保安全，已停用編輯。'],
  'The checksum region is invalid.': ['チェックサム領域が無効です。', '校验和区域无效。', '檢查碼區域無效。'],
  'The input save checksum is invalid; editing is disabled for safety.': ['入力されたセーブデータのチェックサムが無効です。安全のため編集を無効にしました。', '输入存档的校验和无效；为确保安全，编辑已停用。', '輸入存檔的檢查碼無效；為確保安全，已停用編輯。'],
  'There are no changes to download.': ['ダウンロードする変更はありません。', '没有可下载的更改。', '沒有可下載的變更。'],
  'Checksum verification failed. No file was downloaded.': ['チェックサムの検証に失敗しました。ファイルはダウンロードされませんでした。', '校验和验证失败。未下载文件。', '檢查碼驗證失敗。未下載檔案。'],
  'Choose an item from the catalog.': ['カタログからアイテムを選択してください。', '请从目录中选择物品。', '請從目錄中選擇物品。'],
  'Quantity must be a positive whole number.': ['個数は1以上の整数で入力してください。', '数量必须为正整数。', '數量必須為正整數。'],
  'Item quantity must be a whole number from 0 to 2,147,483,647.': ['アイテム数量は0から2,147,483,647までの整数で入力してください。', '物品数量必须是 0 到 2,147,483,647 之间的整数。', '物品數量必須是 0 到 2,147,483,647 之間的整數。'],
  'This bag item quantity cannot be safely changed.': ['この所持品の数量は安全に変更できません。', '无法安全修改此背包物品的数量。', '無法安全修改此背包物品的數量。'],
  'Item amount unchanged.': ['アイテム数量は変更されていません。', '物品数量未更改。', '物品數量未變更。'],
  'Item amount change queued.': ['アイテム数量の変更を保留しました。', '已暂存物品数量更改。', '已暫存物品數量變更。'],
  'A bag item quantity was queued more than once.': ['所持品数量の変更が重複しています。', '同一背包物品数量被重复暂存。', '同一背包物品數量被重複暫存。'],
  'The selected item has no recognized primary trait.': ['選択したアイテムの主特性を認識できません。', '无法识别所选物品的主词条。', '無法識別所選物品的主詞條。'],
  'Choose a secondary trait available for the selected Sigil.': ['選択したジーンで使用できる第2特性を選択してください。', '请选择所选因子可用的副词条。', '請選擇所選因子可用的副詞條。'],
  'This Sigil requires its fixed secondary trait.': ['このジーンには固定の第2特性が必要です。', '此因子必须使用其固定副词条。', '此因子必須使用其固定副詞條。'],
  'Read-back verification failed. No file was downloaded.': ['読み戻し検証に失敗しました。ファイルはダウンロードされませんでした。', '回读验证失败。未下载文件。', '讀回驗證失敗。未下載檔案。'],
  'Choose an item from the catalog': ['カタログからアイテムを選択', '从目录中选择物品', '從目錄中選擇物品'],
  'fixed': ['固定', '固定', '固定'],
  'selectable': ['選択可能', '可选', '可選'],
  'copied from': ['複製元：', '复制自', '複製自'],
  'catalog selection': ['カタログから選択', '从目录选择', '從目錄選擇'],
  'traits': ['個の特性', '个词条', '個詞條'],
  'Level 1': ['レベル 1', '等级 1', '等級 1'],
}

const CHARACTER_NAMES = {
  Gran: ['グラン', '格兰', '格蘭'],
  Djeeta: ['ジータ', '姬塔', '姬塔'],
  Katalina: ['カタリナ', '卡塔莉娜', '卡塔莉娜'],
  Rackam: ['ラカム', '拉卡姆', '拉卡姆'],
  Io: ['イオ', '伊欧', '伊歐'],
  Eugen: ['オイゲン', '欧根', '歐根'],
  Rosetta: ['ロゼッタ', '罗塞塔', '羅塞塔'],
  Ghandagoza: ['ガンダゴウザ', '刚达戈萨', '剛達戈薩'],
  Ferry: ['フェリ', '菲莉', '菲莉'],
  Lancelot: ['ランスロット', '兰斯洛特', '蘭斯洛特'],
  Vane: ['ヴェイン', '威恩', '威恩'],
  Percival: ['パーシヴァル', '帕希瓦尔', '帕希瓦爾'],
  Siegfried: ['ジークフリート', '齐格飞', '齊格飛'],
  Charlotta: ['シャルロッテ', '夏洛特', '夏洛特'],
  Tweyen: ['ソーン', '妥恩', '妥恩'],
  Yodarha: ['ヨダルラーハ', '尤达尔拉哈', '尤達爾拉哈'],
  Narmaya: ['ナルメア', '娜露梅', '娜露梅'],
  Gallanza: ['ガランツァ', '加兰查', '加蘭查'],
  Zeta: ['ゼタ', '泽塔', '澤塔'],
  Id: ['イド', '伊德', '伊德'],
  Vaseraga: ['バザラガ', '巴萨拉卡', '巴薩拉卡'],
  Cagliostro: ['カリオストロ', '卡莉奥丝特罗', '卡莉奧絲特羅'],
  Sandalphon: ['サンダルフォン', '桑达尔冯', '桑達爾馮'],
  Seofon: ['シエテ', '希耶提', '希耶提'],
  Fediel: ['フェディエル', '菲迪艾尔', '菲迪艾爾'],
  Beatrix: ['ベアトリクス', '贝阿朵莉丝', '貝阿朵莉絲'],
  Maglielle: ['マギラフリラ', '玛琪拉芙丽拉', '瑪琪拉芙麗拉'],
  Eustace: ['ユーステス', '尤斯提斯', '尤斯提斯'],
  Fraux: ['フラウ', '芙劳', '芙勞'],
}

const STAT_NAMES = {
  Attack: ['攻撃力', '攻击力', '攻擊力'],
  HP: ['HP', 'HP', 'HP'],
  'Critical Hit Rate': ['クリティカル確率', '暴击率', '暴擊率'],
  'Stun Power': ['スタン値', '昏厥值', '昏厥值'],
  'Skill Damage': ['アビリティダメージ', '技能伤害', '技能傷害'],
  'Skybound Art Damage': ['奥義ダメージ', '奥义伤害', '奧義傷害'],
  'Chain Burst Damage': ['チェインバーストダメージ', '连锁爆发伤害', '連鎖爆發傷害'],
  'Normal Attack Damage Cap': ['通常攻撃ダメージ上限', '普通攻击伤害上限', '普通攻擊傷害上限'],
  'Skill Damage Cap': ['アビリティダメージ上限', '技能伤害上限', '技能傷害上限'],
  'Skybound Art Damage Cap': ['奥義ダメージ上限', '奥义伤害上限', '奧義傷害上限'],
  'Healing Cap': ['回復上限', '回复上限', '回復上限'],
}

const GENERIC_TERMS = {
  Sigil: ['ジーン', '因子', '因子'],
  Wrightstone: ['加護', '辉石', '輝石'],
}

// Wrightstone type names use the Japanese 加護 terminology.
const WRIGHTSTONE_NAMES = {
  'Dread Wrightstone': ['畏怖の加護', '恐惧辉石（Dread Wrightstone）', '恐懼輝石（Dread Wrightstone）'],
  'Vitality Wrightstone': ['息吹の加護', '生命辉石（Vitality Wrightstone）', '生命輝石（Vitality Wrightstone）'],
  'Fortification Wrightstone': ['鎮守の加護', '坚固辉石（Fortification Wrightstone）', '堅固輝石（Fortification Wrightstone）'],
  'Sequestration Wrightstone': ['隔絶の加護', '隔绝辉石（Sequestration Wrightstone）', '隔絕輝石（Sequestration Wrightstone）'],
}

export function normalizeLanguage(language) {
  return SUPPORTED_LANGUAGES.has(language) ? language : 'en'
}

export function initialLanguage() {
  try {
    return normalizeLanguage(window.localStorage.getItem(LANGUAGE_KEY))
  } catch {
    return 'en'
  }
}

export function saveLanguage(language) {
  try {
    window.localStorage.setItem(LANGUAGE_KEY, normalizeLanguage(language))
  } catch {
    // The current selection still works if storage is disabled.
  }
}

export function localizeCharacter(name, language) {
  const index = LANGUAGE_INDEX[normalizeLanguage(language)]
  return index === undefined ? name : CHARACTER_NAMES[name]?.[index] ?? name
}

export function characterSearchNames(name) {
  return [name, ...(CHARACTER_NAMES[name] ?? [])]
}

export function localizeInventoryTerm(name, kind, language) {
  const normalizedLanguage = normalizeLanguage(language)
  if (normalizedLanguage === 'en') return name
  if (kind === 'wrightstone') return WRIGHTSTONE_NAMES[name]?.[LANGUAGE_INDEX[normalizedLanguage]] ?? name
  const collection = kind === 'trait' ? INVENTORY_TERMS.traits : INVENTORY_TERMS.sigils
  return collection[name]?.[normalizedLanguage] ?? name
}

export function allInventoryTermNames(name, kind) {
  if (kind === 'wrightstone') return [name, ...(WRIGHTSTONE_NAMES[name] ?? [])]
  const collection = kind === 'trait' ? INVENTORY_TERMS.traits : INVENTORY_TERMS.sigils
  return [name, ...Object.values(collection[name] ?? {})]
}

export function localizeMaterialItem(name, language) {
  const normalizedLanguage = normalizeLanguage(language)
  if (normalizedLanguage === 'en') return name

  const wrightstone = name.match(/^(Dread|Vitality|Fortification|Sequestration) Wrightstone \(ITEM_[^)]+\)$/)
  if (wrightstone) return localizeInventoryTerm(`${wrightstone[1]} Wrightstone`, 'wrightstone', normalizedLanguage)

  return normalizedLanguage === 'ja' ? MATERIAL_ITEM_TERMS[name] ?? name : name
}

export function allMaterialItemNames(name, language) {
  return [...new Set([name, localizeMaterialItem(name, language)])]
}

function translateDynamicText(text, language) {
  const index = LANGUAGE_INDEX[language]
  if (index === undefined) return text

  let match = text.match(/^(.*) · (fixed secondary|selectable secondary)$/)
  if (match) {
    const secondary = UI_TRANSLATIONS[match[2]]?.[index] ?? match[2]
    return `${localizeInventoryTerm(match[1], 'sigil', language)} · ${secondary}`
  }
  match = text.match(/^Choose a (Sigil|Wrightstone)$/)
  if (match) return [`${match[1] === 'Sigil' ? 'ジーン' : '加護'}を選択`, `${match[1] === 'Sigil' ? '选择因子' : '选择辉石'}`, `${match[1] === 'Sigil' ? '選擇因子' : '選擇輝石'}`][index]
  match = text.match(/^(\d+) items? queued$/)
  if (match) return [
    `${match[1]} 件を追加予定`,
    `已排队 ${match[1]} 件物品`,
    `已排入佇列 ${match[1]} 件物品`,
  ][index]
  match = text.match(/^(\d+) changes? queued$/)
  if (match) return [`${match[1]} 件の変更を保留中`, `已暂存 ${match[1]} 项更改`, `已暫存 ${match[1]} 項變更`][index]
  match = text.match(/^Read-back verification failed for bag item quantity in unit (\d+)\.$/)
  if (match) return [`ユニット ${match[1]} のアイテム数量を読み戻し検証できませんでした。`, `无法验证单位 ${match[1]} 的物品数量回读值。`, `無法驗證單位 ${match[1]} 的物品數量讀回值。`][index]
  match = text.match(/^(\d+)\/(\d+) filled$/)
  if (match) return [`${match[1]}/${match[2]} 個設定済み`, `已填入 ${match[1]}/${match[2]}`, `已填入 ${match[1]}/${match[2]}`][index]
  match = text.match(/^(.+) · (\d+)\/(\d+) filled$/)
  if (match) return `${match[1]} · ${translateDynamicText(`${match[2]}/${match[3]} filled`, language)}`
  match = text.match(/^Sigil Lv (\d+)$/)
  if (match) return [`ジーン Lv ${match[1]}`, `因子等级 ${match[1]}`, `因子等級 ${match[1]}`][index]
  match = text.match(/^Serial (\d+)$/)
  if (match) return [`シリアル ${match[1]}`, `序列号 ${match[1]}`, `序號 ${match[1]}`][index]
  match = text.match(/^Lv (\d+)$/)
  if (match) return [`Lv ${match[1]}`, `等级 ${match[1]}`, `等級 ${match[1]}`][index]
  match = text.match(/^T(\d+) (.+) · Lv (\d+)$/)
  if (match) return [`特性${match[1]} ${localizeInventoryTerm(match[2], 'trait', language)} · Lv ${match[3]}`, `词条${match[1]} ${localizeInventoryTerm(match[2], 'trait', language)} · Lv ${match[3]}`, `詞條${match[1]} ${localizeInventoryTerm(match[2], 'trait', language)} · Lv ${match[3]}`][index]
  match = text.match(/^(Sigil Lv \d+|Serial \d+) · Unit (\d+) · (assigned in source|bag item|queued for removal|active in source)$/)
  if (match) {
    const title = translateDynamicText(match[1], language)
    const owner = UI_TRANSLATIONS[match[3]]?.[index] ?? match[3]
    return [`${title} · ユニット ${match[2]} · ${owner}`, `${title} · 单位 ${match[2]} · ${owner}`, `${title} · 單位 ${match[2]} · ${owner}`][index]
  }
  match = text.match(/^([\d,]+) in bag · ([\d,]+) empty slots$/)
  if (match) return [`所持品 ${match[1]} 個 · 空き ${match[2]} スロット`, `背包中 ${match[1]} 件 · 空槽位 ${match[2]} 个`, `背包中 ${match[1]} 件 · 空欄位 ${match[2]} 個`][index]
  match = text.match(/^Showing 100 of ([\d,]+) matches\. Refine the item name or trait search to narrow the list\.$/)
  if (match) return [`${match[1]} 件中100件を表示中。名前や特性を検索して絞り込んでください。`, `显示 ${match[1]} 条匹配结果中的前 100 条。请按物品名称或词条缩小范围。`, `顯示 ${match[1]} 筆符合結果中的前 100 筆。請依物品名稱或詞條縮小範圍。`][index]
  match = text.match(/^Showing ([\d,]+) of ([\d,]+) item matches\.$/)
  if (match) return [`${match[2]} 件中${match[1]}件を表示中`, `已显示 ${match[1]} 条，共 ${match[2]} 条匹配结果`, `已顯示 ${match[1]} 筆，共 ${match[2]} 筆符合結果`][index]
  match = text.match(/^Showing ([\d,]+) of ([\d,]+) matching Sigils\. Add a filter to narrow\.$/)
  if (match) return [`一致するジーン${match[2]}件中${match[1]}件を表示中。検索条件を追加して絞り込んでください。`, `显示 ${match[1]} 条，共 ${match[2]} 条符合的因子。可增加筛选条件缩小范围。`, `已顯示 ${match[1]} 筆，共 ${match[2]} 筆符合的因子。可增加篩選條件縮小範圍。`][index]
  match = text.match(/^([\d,]+) matching Sigils · grouped by first trait\.$/)
  if (match) return [`第1特性ごとに分類されたジーンが${match[1]}件見つかりました。`, `找到 ${match[1]} 个因子，结果按第一词条分组。`, `找到 ${match[1]} 個因子，結果依第一詞條分組。`][index]
  match = text.match(/^Level (\d+) · (.+)$/)
  if (match) return [`レベル ${match[1]} · ${match[2]}`, `等级 ${match[1]} · ${match[2]}`, `等級 ${match[1]} · ${match[2]}`][index]
  match = text.match(/^LV (\d+)(.*)$/)
  if (match) return [`Lv ${match[1]}${match[2]}`, `等级 ${match[1]}${match[2]}`, `等級 ${match[1]}${match[2]}`][index]
  match = text.match(/^(\d+) overmastery slots?(?: · (\d+) bag additions?)?$/)
  if (match) return [
    `オーバーマスタリー枠 ${match[1]} 件${match[2] ? ` · 所持品の追加 ${match[2]} 件` : ''}`,
    `角色强化槽位 ${match[1]} 项${match[2] ? ` · 背包新增 ${match[2]} 项` : ''}`,
    `角色強化欄位 ${match[1]} 項${match[2] ? ` · 背包新增 ${match[2]} 項` : ''}`,
  ][index]
  match = text.match(/^(\d+) traits$/)
  if (match) return [`特性 ${match[1]} 件`, `${match[1]} 个词条`, `${match[1]} 個詞條`][index]
  match = text.match(/^(\d+) characters$/)
  if (match) return [`キャラクター ${match[1]} 人`, `${match[1]} 名角色`, `${match[1]} 名角色`][index]
  match = text.match(/^ · (\d+) characters$/)
  if (match) return [` · キャラクター ${match[1]} 人`, ` · ${match[1]} 名角色`, ` · ${match[1]} 名角色`][index]
  match = text.match(/^·\s*(\d+) characters$/)
  if (match) return [`· キャラクター ${match[1]} 人`, `· ${match[1]} 名角色`, `· ${match[1]} 名角色`][index]
  match = text.match(/^Unit (\d+)$/)
  if (match) return [`ユニット ${match[1]}`, `单位 ${match[1]}`, `單位 ${match[1]}`][index]
  match = text.match(/^UNIT (\d+)$/)
  if (match) return [`ユニット ${match[1]}`, `单位 ${match[1]}`, `單位 ${match[1]}`][index]
  match = text.match(/^(\d+) empty slots$/)
  if (match) return [`空きスロット ${match[1]} 個`, `空槽位 ${match[1]} 个`, `空欄位 ${match[1]} 個`][index]
  match = text.match(/^(Lv \d+|\d+ traits) · (copied from (\d+)|catalog selection)$/)
  if (match) {
    const itemSummary = translateDynamicText(match[1], language)
    const source = match[3]
      ? [`${match[3]} から複製`, `复制自 ${match[3]}`, `複製自 ${match[3]}`][index]
      : UI_TRANSLATIONS['catalog selection'][index]
    return `${itemSummary} · ${source}`
  }
  match = text.match(/^Community raw override · 0x03FF$/)
  if (match) return [`コミュニティ独自の生値設定 · 0x03FF`, `社区原始值覆盖 · 0x03FF`, `社群原始值覆寫 · 0x03FF`][index]
  match = text.match(/^Compatibility ID · (0x[0-9A-F]+)$/)
  if (match) return `${UI_TRANSLATIONS['Compatibility ID'][index]} · ${match[1]}`
  match = text.match(/^The stored level (0x[0-9A-F]+) is invalid and will be preserved\.$/)
  if (match) return [`保存レベル ${match[1]} は無効です。値は保持されます。`, `已存储等级 ${match[1]} 无效，将予以保留。`, `已儲存等級 ${match[1]} 無效，將予以保留。`][index]
  match = text.match(/^Stored ID (0x[0-9A-F]+) will be preserved\.$/)
  if (match) return [`保存ID ${match[1]} は保持されます。`, `已存储 ID ${match[1]} 将予以保留。`, `已儲存 ID ${match[1]} 將予以保留。`][index]
  match = text.match(/^Unrecognized existing stat · (0x[0-9A-F]+) \(preserved\)$/)
  if (match) return [`認識できない既存能力 · ${match[1]}（保持）`, `未识别的现有属性 · ${match[1]}（保留）`, `未識別的現有屬性 · ${match[1]}（保留）`][index]
  match = text.match(/^Only (\d+) empty (Sigil|Wrightstone) slots remain\.$/)
  if (match) {
    const item = GENERIC_TERMS[match[2]]?.[index] ?? match[2]
    return [`空きスロットは残り${match[1]}個です（${item}）。`, `仅剩 ${match[1]} 个${item}槽位。`, `僅剩 ${match[1]} 個${item}欄位。`][index]
  }
  match = text.match(/^There are no reusable empty (Sigil|Wrightstone) slots left\.$/)
  if (match) {
    const item = GENERIC_TERMS[match[1]]?.[index] ?? match[1]
    return [`再利用できる空きスロット（${item}）はありません。`, `没有可重复使用的空闲${item}槽位。`, `沒有可重複使用的空閒${item}欄位。`][index]
  }
  match = text.match(/^Unrecognized stored level (0x[0-9A-F]+)\.$/)
  if (match) return [`認識できない保存レベル ${match[1]}。`, `未识别的已存储等级 ${match[1]}。`, `未識別的已儲存等級 ${match[1]}。`][index]
  match = text.match(/^Unrecognized stat (0x[0-9A-F]+); its data will be preserved unless this slot is changed\.$/)
  if (match) return [`認識できない能力 ${match[1]}。このスロットを変更しない限りデータは保持されます。`, `未识别的属性 ${match[1]}；除非更改此槽位，否则会保留其数据。`, `未識別的屬性 ${match[1]}；除非變更此欄位，否則會保留其資料。`][index]
  match = text.match(/^Not enough empty (sigil|Wrightstone) slots: need (\d+), have (\d+)\.$/)
  if (match) {
    const item = GENERIC_TERMS[match[1] === 'sigil' ? 'Sigil' : 'Wrightstone']?.[index] ?? match[1]
    return [`${item}の空きスロットが不足しています。必要数：${match[2]}、利用可能：${match[3]}。`, `${item}空槽位不足：需要 ${match[2]} 个，可用 ${match[3]} 个。`, `${item}空欄位不足：需要 ${match[2]} 個，可用 ${match[3]} 個。`][index]
  }
  match = text.match(/^Read-back verification failed for (.+)\.$/)
  if (match) return [`${match[1]} の読み戻し検証に失敗しました。`, `${match[1]} 的回读验证失败。`, `${match[1]} 的讀回驗證失敗。`][index]
  match = text.match(/^Slot (\d+) for (.+) is incomplete\.$/)
  if (match) return [`${match[2]} のスロット ${match[1]} は不完全です。`, `${match[2]} 的槽位 ${match[1]} 不完整。`, `${match[2]} 的欄位 ${match[1]} 不完整。`][index]
  match = text.match(/^· (\d+) bag changes?$/)
  if (match) return [`· 所持品の変更 ${match[1]} 件`, `· 背包更改 ${match[1]} 项`, `· 背包變更 ${match[1]} 項`][index]
  match = text.match(/^(\d+) changes? queued$/)
  if (match) return [`${match[1]} 件の変更を保留中`, `已排队 ${match[1]} 项更改`, `已排隊 ${match[1]} 項變更`][index]
  match = text.match(/^Use a whole number from 0 to ([\d,]+)\.$/)
  if (match) return [`0から${match[1]}までの整数を入力してください。`, `请输入 0 到 ${match[1]} 之间的整数。`, `請輸入 0 到 ${match[1]} 之間的整數。`][index]
  match = text.match(/^Mastery Points must be a whole number from 0 to ([\d,]+)\.$/)
  if (match) return [`マスタリーポイントは0から${match[1]}までの整数で入力してください。`, `精通点数必须是 0 到 ${match[1]} 之间的整数。`, `精通點數必須是 0 到 ${match[1]} 之間的整數。`][index]
  match = text.match(/^· (\d+) summon additions?$/)
  if (match) return [`· 召喚石の追加 ${match[1]} 件`, `· 新增召唤石 ${match[1]} 个`, `· 新增召喚石 ${match[1]} 個`][index]
  match = text.match(/^Only (\d+) empty summon slots remain\.$/)
  if (match) return [`召喚石の空きスロットは残り${match[1]}個です。`, `仅剩 ${match[1]} 个召唤石空槽位。`, `僅剩 ${match[1]} 個召喚石空欄位。`][index]
  match = text.match(/^Downloaded (.+); checksum, (\d+) overmastery edits, (\d+) bag additions, (\d+) bag removals, (\d+) item quantity edits, (\d+) summon additions, and (\d+) Mastery Points edits verified\.$/)
  if (match) return [
    `${match[1]} をダウンロードしました。チェックサム、オーバーマスタリー変更 ${match[2]} 件、所持品追加 ${match[3]} 件・削除 ${match[4]} 件、アイテム数量変更 ${match[5]} 件、召喚石追加 ${match[6]} 件、マスタリーポイント変更 ${match[7]} 件を検証しました。`,
    `已下载 ${match[1]}。校验和、角色强化更改 ${match[2]} 项、背包新增 ${match[3]} 项及移除 ${match[4]} 项、物品数量更改 ${match[5]} 项、召唤石新增 ${match[6]} 项、精通点数更改 ${match[7]} 项均已验证。`,
    `已下載 ${match[1]}。檢查碼、角色強化變更 ${match[2]} 項、背包新增 ${match[3]} 項及移除 ${match[4]} 項、物品數量變更 ${match[5]} 項、召喚石新增 ${match[6]} 項、精通點數變更 ${match[7]} 項均已驗證。`,
  ][index]
  match = text.match(/^Downloaded (.+); checksum, (\d+) overmastery edits, (\d+) bag additions, (\d+) bag removals, and (\d+) Mastery Points edits verified\.$/)
  if (match) return [
    `${match[1]} をダウンロードしました。チェックサム、オーバーマスタリーの変更 ${match[2]} 件、所持品の追加 ${match[3]} 件と削除 ${match[4]} 件、マスタリーポイントの変更 ${match[5]} 件を検証しました。`,
    `已下载 ${match[1]}。校验和、角色强化更改 ${match[2]} 项、背包新增 ${match[3]} 项及移除 ${match[4]} 项、精通点数更改 ${match[5]} 项均已验证。`,
    `已下載 ${match[1]}。檢查碼、角色強化變更 ${match[2]} 項、背包新增 ${match[3]} 項及移除 ${match[4]} 項、精通點數變更 ${match[5]} 項均已驗證。`,
  ][index]
  match = text.match(/^The (sigil|wrightstone) slot counter or serial records are ambiguous, so this save cannot be edited safely\.$/)
  if (match) return [`${match[1] === 'sigil' ? 'ジーン' : '加護'}のスロット数またはシリアル記録が不明確なため、このセーブは安全に編集できません。`, `由于${match[1] === 'sigil' ? '因子' : '辉石'}槽位计数器或序列号记录不明确，无法安全编辑此存档。`, `由於${match[1] === 'sigil' ? '因子' : '輝石'}欄位計數器或序號紀錄不明確，無法安全編輯此存檔。`][index]
  return text
}

export function localizeText(text, language) {
  const normalizedLanguage = normalizeLanguage(language)
  const index = LANGUAGE_INDEX[normalizedLanguage]
  if (index === undefined) return text

  const ui = UI_TRANSLATIONS[text]
  if (ui) return ui[index]
  if (CHARACTER_NAMES[text]) return CHARACTER_NAMES[text][index]
  if (STAT_NAMES[text]) return STAT_NAMES[text][index]
  const inventoryTerm = localizeInventoryTerm(text, 'trait', normalizedLanguage)
  if (inventoryTerm !== text) return inventoryTerm
  const sigilTerm = localizeInventoryTerm(text, 'sigil', normalizedLanguage)
  if (sigilTerm !== text) return sigilTerm
  const wrightstoneTerm = localizeInventoryTerm(text, 'wrightstone', normalizedLanguage)
  if (wrightstoneTerm !== text) return wrightstoneTerm
  const genericTerm = GENERIC_TERMS[text]
  if (genericTerm) return genericTerm[index]
  if (text.endsWith(' *')) {
    const label = localizeText(text.slice(0, -2), normalizedLanguage)
    if (label !== text.slice(0, -2)) return `${label} *`
  }
  return translateDynamicText(text, normalizedLanguage)
}

export function localizeDOM(root, language) {
  const normalizedLanguage = normalizeLanguage(language)
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  let node = walker.nextNode()
  while (node) {
    const value = node.nodeValue ?? ''
    const content = value.trim()
    if (content) {
      const start = value.match(/^\s*/)?.[0] ?? ''
      const end = value.match(/\s*$/)?.[0] ?? ''
      node.nodeValue = `${start}${localizeText(content, normalizedLanguage)}${end}`
    }
    node = walker.nextNode()
  }

  for (const element of root.querySelectorAll('*')) {
    for (const attribute of ['aria-label', 'placeholder', 'title', 'label']) {
      const value = element.getAttribute(attribute)
      if (value) element.setAttribute(attribute, localizeText(value, normalizedLanguage))
    }
  }

  const languageOption = LANGUAGE_OPTIONS.find(({ value }) => value === normalizedLanguage)
  if (languageOption) document.documentElement.lang = languageOption.htmlLang
}
