/* Table reader for dBase, FoxPro, Clipper and Paradox. */
const FREQ={"tw": "公司有限股份廠號電話地址街路段巷弄樓室縣市區鄉鎮村里鄰姓名客戶編數量單價金額合計備註日期訂產品規格庫存倉採購供應商統一發票王李張劉陳楊黃趙周吳徐孫朱馬胡郭林何高梁鄭羅宋謝唐韓曹許鄧蕭馮曾程蔡彭潘袁於董余蘇葉呂魏蔣田杜丁沈姜范江傅鐘盧汪戴崔任陸廖姚方邱夏譚韋賈鄒石熊孟秦閻薛侯雷白龍郝孔邵史毛常萬顧賴武康賀嚴尹錢施牛洪龔貿易企業社行工實科技五利大協富和山鋼鐵銅鋁塑膠橡紙箱螺絲是不人的在國我這為中個了他們會來以年上要時到對你麼也能就可出生說家後過與學成用自現沒下多都還作得開經好動而法政事月看之子所分嗎主民本新天定全其同但最如前部當進什被美因等那著裡樣關機長小些很去理內道面間從起力及問然將想心只並體種已點加由者外意重員文情三無第題場女網此給代真讓果位或表兩該正次相建活通化使世西資度明她怎知教比做更手認性特提總入結物立展東己把戰務影制信目向設受又解別界軍安愛治報府保見接組它北海回選變平決論議至車視少再處始身件權臺共運站原各記口斯交快打老反持直據式聯南才放感傳院際導劃今歷術元強改基需完頭領門圖亞水求管覺帶書候片指系太黨必級隊約非專幾達集十吧取服二每請包告先參辦球像類廣師造稱收兒遊團色濟示聽城調線則流義證根確友況氣語京近樂士望支爾標難委命條推舉走爭死啊容卻克續英案港織觀首且研校拉失形華言料官轉較質字男香省未歡護查親整四照究識創佈增眾型風哪費育誰消空即跟源準孩息項離節算邊具清連德投構喜演光響神擊須獲境便除步聲寫州律星助希屬引農音職列象害思器態找戲殺賽住族括紀試洲買裝局醫顯深功值巴注考極維責版早往越吃模另警玩預精幹切超呢足終效歲斷評環群營例繼遠驗習夠革獨係隨媽房錄勢錯故致花拿僅速火聞簡控百負優察留雖滿病晚止興米劇蘭黑派置朋藝絕宣熱否落叫積低歐域監傷土週幫古願播畫談頻圍訴尼居免讀母送製哥防依衛策批念修剛食印底夫灣眼率講密雙壓範初待令假配獎層破停半擔承測飛適救執排阿判審佔輕財歌普突班席父笑福旅般似養升園微久仍換犯河險絡述銷復狀紅介擇青討款緊乎檢均銀堅差抗移副甚角漢店罪景館千卡章奇激波素互億朝威六攻博央鬥載島訪藥怕油壞庭核益俄付享射腦充陽賣短釋溫您彈遇刻擁碼秘寶婚典按危敗輸善拍兵細八惡降減材遺某補築血媒夜階倒靠疑背瞭哈略納弟穿座臨療答姐退牌婦屆析追缺勝亡航暴酒衝永督索味恐盟毒束誤訓帝私貨授融布懷勞詞登志皇異吸課禮訊頁困逐季牙妹槍露健封貴夢亂左亮操輯售穩練沙端儘曲畢幣擴徵遭序攝奧臉概湖軟烈趣聖伊雜迫呼守礎塊藏禁午亦七迎急竟套怪努尚寧靈右鮮輪宗幕肯綜招爆附含驚搞騙違雲慮倫澳競草幸尋謂衣避固舞架慶抓船九智炸餘良揮侵頓狗漫既獻探舊若跑簽損繫野迷刑裁脫透坐啟忘棄掉翻慢睡童染延敢培冷句漸促春坦爸歸唯譯啦盡予散複飯召申洋醒痛麗唱敵針汽謀紹稅靜閱滅趕順肉吉堂魚苦憲岸弱餐聚筆混廳休蛋捕贏楚估浪彩奪妻障災尊篇詩頂末榮蒙誌獄涉魯阻巨貼熟屋援嘛績途豐逃紐諾兄植替廢宮奶伴挑殘雨刺搜床佛魔懂鍵澤徒盤縮毫隱尤洗抵駐閉襲忙暗沉貝徑默蓋託兼覆側輛丹距抱哦喝伯拜薩勵板郵偷寬緩跳木籍租毀觸描震夥洛樹腳烏鼓悲潮遍轄署旁盛粉逼鏈塞符幅陣遲純掌罰拒潛誠檔撤陷津摩雞秀旗沿", "cn": "公司有限股份厂号电话地址街路段巷弄楼室县市区乡镇村里邻姓名客户编数量单价金额合计备注日期订产品规格库存仓采购供应商统一发票王李张刘陈杨黄赵周吴徐孙朱马胡郭林何高梁郑罗宋谢唐韩曹许邓萧冯曾程蔡彭潘袁于董余苏叶吕魏蒋田杜丁沈姜范江傅钟卢汪戴崔任陆廖姚方邱夏谭韦贾邹石熊孟秦阎薛侯雷白龙郝孔邵史毛常万顾赖武康贺严尹钱施牛洪龚贸易企业社行工实科技五利大协富和山钢铁铜铝塑胶橡纸箱螺丝是不人的在国我这为中个了他们会来以年上要时到对你么也能就可出生家说后过与学成用自现没下多都还作得开经好动而法政事月看之子所分吗主民本新天定全其同但最如前部当进什被美因等那样关机长小些很去理内道面间着从只并起力及问然将想心体种已点加由者外意重员文情三无第题场女网此制给代真让果位表或两该正次相建活通化使世西资度系明她怎知教比做更手认性特提总入结物立展东己把战务影信目向设受又解别界军回安爱治报府保见接组它北海选变平决论台议至车视少再处始身件权共运站原各记口斯交快打老反持直据式联南才放感传院历际划导今术元强改基需完头领门图亚水求管觉带书候片指太游党必级队约非专几达集十吧取布服二每请包告先参办球像类广师造称收儿团色济示听城调线则流义证根确友况气语京近乐士望支尔标难委命条推举走争死克啊容却续准英案港织观首干且研校拉失形华言料官转较质字男香省未欢护查亲整四照究识创增众型风哪费育谁消空即跟具源孩息项离节获算边清连德投构喜演光响神击须境便除步声写州律星助希属引农音职列象害思器复态找戏杀赛局住族括纪试洲买装医显深功值巴考极维责版早往越吃模另警玩预精切超呢足终效岁断评环群营例继远验习够革独致随妈房录势错故花拿仅速火闻简控百负优察留虽满病晚止兴米剧兰黑派置朋艺绝宣热否落叫积低欧域监伤土帮古愿播画谈频围诉尼居免读母送哥防依念卫尽策批志修刚食印底夫湾眼率讲密双压初待令假配奖层破停半担承测飞适救执排阿判审占轻财歌普突升班席父笑福旅般似养园微久仍换犯河险络述销状红介择青讨款紧乎检均银坚差抗移副甚角汉店罪景馆千卡章奇激波素斗互亿朝威六攻恶著博央载岛访药怕油坏庭核益俄付享射脑背充阳卖短释温您弹遇刻拥码秘宝婚典按危败输善拍兵征细八降减材遗某补筑血媒夜阶倒靠疑哈略纳弟冲穿临疗答姐退牌妇届析追缺胜亡航暴酒永督索味座恐盟毒束误签训帝私货授融怀劳词登皇异吸课礼讯页困逐季幸牙妹枪露健封贵梦乱左亮操辑售稳练沙端曲毕币扩遭序摄奥脸概借湖软烈趣圣伊杂迫呼守础块藏禁午亦七板迎急竟套怪努尚宁灵右鲜轮宗幕肯综招爆附含惊搞骗违云虑伦澳竞草寻坐谓衣避固舞架庆抓船九智炸良挥侵顿狗漫既献探旧若跑损野迷刑裁脱透启忘弃掉托翻慢睡童染延敢培毁冷句渐汇促春坦爸归唯译巨啦予散饭召申洋醒痛丽唱敌针伙汽谋绍税静阅灭赶顺肉吉赞堂鱼苦宪搜岸弱餐佛聚笔混厅休蛋捕赢楚估浪彩夺妻障灾尊篇诗顶末荣蒙狱涉鲁阻贴熟屋援嘛绩途丰逃纽诺兄植替废宫奶伴抵迹挑残雨刺床魔懂键泽徒盘松缩毫隐尤洗烟驻闭袭忙暗沉贝径默盖兼侧辆丹距抱哦喝伯拜萨励折邮偷链宽缓跳木籍租触描震洛树脚乌鼓悲潮遍辖署旁盛粉逼塞符幅阵迟纯掌罚拒潜诚档撤娘陷津摩鸡秀旗沿昨", "ja": "株式会社有限県市区町村丁目番地電話号氏名顧客商品単価数量金額合計備考日付注文在庫田中山本佐藤鈴木高橋渡辺伊加吉人大出一見分事言行時間生思気年上自子方前今入手国者女作来最無全動月場的用発後定当学性感理何部下画使回実体新物知力通同対度家持多良代業開意内所関戦私長要外変以化取結明法現世食好能味心不楽成面書機初少期小先様立車解報員違近連問仕俺安公記教売特界必悪主強表可題終聞神続選決東他男信情死料真二確正相道受語愛達集向始円彼身別野着活位水点元過次三買引美送重保原切調万店利経第起制待設果海色直民放参組得予約屋白勝指運京認配状系置口誰件応産流読音校欲想進素残政込議空常優由像伝落際質映早撃平消係止足務然頭格天説演士声川反僕線乗登島個供殺存親葉治転帰交風半友支絶夫台広飲王願共夜北完覚判都基録張害失増型顔難念態告和呼容育等形術示収命構笑検返断朝探写緒投装追権観影役再種試君軍曲任住工歳企側週婚嫌望院査技護速論器字太奴視超義土験職営毎普周母団歌光十資効版値病急例段移西更族歩古石未規離済科象撮魔非提警載細率居頃満接異求証福丈攻争働改園低駅黒飛統負師休父室介馬球製隊割復官識守英去造米派展医程除類花換火故処訳察頼減破了編与催精突曜研専為井総助座皆販服域打走差簡退防似建施局府漫修許忘費降岡党寝案比興星末準援阪管深況敵苦怖夢究倒赤協両薬響首習武導若青戻恋枚各路被門評千弾抜逃我痛壊材独極歴図激帯罪館宮具松答適肉含般兵史犯描夏遅遠勢策条熱南囲巻遊階担賞姿軽絵捕絡頂幸境申給振射温右便越環爆寄娘挙補払談療沢脱根敗圧級横詳疑春労危左街戸兄及替余仲領昔銀冷韓恐谷険郎聴困頑崎芸昨焼旅印酒健模血整茶密希裏途因逆倍児監障司紙謝紹属弁端従船久遺", "ko": "주식회사전화번호소서울시구동이름고객상품단가수량금액합계비날짜문재김박최정강조윤장임한오신권황안송류홍다지아는기리로에어하자도스대인나그니해의요라을일제보부으게들은마만면여거원트드를성있무데국우과위세야미모내진공생러유치중간선경했터까분적연관바개실저었것려와학명할교용방당영입발음말되작래운건물행프타습남차레때크통르산더없체네히같월포버년파반후각심예디역카알결두너된업노양며속본랑피감직배출매등군람함처달난력법표좋던민불설런천토살현않워키른루집형청든코종걸점테약질추언겠애님린많외또잘올초격태근복였온친목티편판메못준열받따변브았료절참새머록께능항평돌별늘급증란특렇누술맞즈독느필줄손확페싶먹환투순론길져막씨플석왜럼베광향존색담병활망승립죽얼령갈커찾녀백죠냐봐악글혼뭐축좀총완왔블북곳볼쪽림될창족육잡책접릴엔범침긴겨벌클케및취퍼검험빠쓰션졌패응충움왕앞렸희눈채엄끝락밀억폭견규련협극쳐랜힘츠냥착슨끼됐귀탄뒤찰몰째답셨놓럽잠슬삼셔허뉴첫놀택넘써닌쿠철돼탈쟁획십났먼떠캐죄둘큰줘밤팀돈농골싸곡링굴몇널갔봤떤혀뿐빨혹켜엘릭틀득례측센갑휴몸떨램밖갖떻익웃찬념암효얘욕듯높깨팔꾸쉬잖팅꺼징숙뜻논벽탁폰맨염풍렌웨풀붙넷맛압텐홈찍콘싫벤즐궁폐봉괴숨슈척녕짓잔솔뭔콜쇼헤퇴빈찮싱밝멋듣꼭컨겁괜턴꿈헌좌흥율쳤층얻믿곤델넣랐겼앨빌웠혈큼컴칭뮤컬칠읽텔덕앙뛰빛맡템률냈벨맥옷롭멀킨픽꽃딸끌됩흔즘낸롯몬젠킬칼킹홀옥짝딩똑닥짐훈튼팬낮혁균즉닐핵삶쁜털쓸엇흐럴쁘놈푸늦딱녹앤탐뷰빼캠씀칙렉쉽샤섹룹켓략랍씩핑픈랙퓨폴곧땅끔웹혜앉낙므튜뜨틴잊휘낼줬랬촌벗졸촬춘촉럭걱셀힌낌끄깐탕밥꼬릿윈랄쩌쯤섭옆뭘납흘뇌닉잃즌롤닝맹섬녁핀깊둥슴렀멤켰"};
const DOS={"cp437": "ÇüéâäàåçêëèïîìÄÅÉæÆôöòûùÿÖÜ¢£¥₧ƒáíóúñÑªº¿⌐¬½¼¡«»░▒▓│┤╡╢╖╕╣║╗╝╜╛┐└┴┬├─┼╞╟╚╔╩╦╠═╬╧╨╤╥╙╘╒╓╫╪┘┌█▄▌▐▀αßΓπΣσµτΦΘΩδ∞φε∩≡±≥≤⌠⌡÷≈°∙·√ⁿ²■ ", "cp737": "ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩαβγδεζηθικλμνξοπρσςτυφχψ░▒▓│┤╡╢╖╕╣║╗╝╜╛┐└┴┬├─┼╞╟╚╔╩╦╠═╬╧╨╤╥╙╘╒╓╫╪┘┌█▄▌▐▀ωάέήϊίόύϋώΆΈΉΊΌΎΏ±≥≤ΪΫ÷≈°∙·√ⁿ²■ ", "cp775": "ĆüéāäģåćłēŖŗīŹÄÅÉæÆōöĢ¢ŚśÖÜø£Ø×¤ĀĪóŻżź”¦©®¬½¼Ł«»░▒▓│┤ĄČĘĖ╣║╗╝ĮŠ┐└┴┬├─┼ŲŪ╚╔╩╦╠═╬Žąčęėįšųūž┘┌█▄▌▐▀ÓßŌŃõÕµńĶķĻļņĒŅ’­±“¾¶§÷„°∙·¹³²■ ", "cp850": "ÇüéâäàåçêëèïîìÄÅÉæÆôöòûùÿÖÜø£Ø×ƒáíóúñÑªº¿®¬½¼¡«»░▒▓│┤ÁÂÀ©╣║╗╝¢¥┐└┴┬├─┼ãÃ╚╔╩╦╠═╬¤ðÐÊËÈıÍÎÏ┘┌█▄¦Ì▀ÓßÔÒõÕµþÞÚÛÙýÝ¯´­±‗¾¶§÷¸°¨·¹³²■ ", "cp852": "ÇüéâäůćçłëŐőîŹÄĆÉĹĺôöĽľŚśÖÜŤťŁ×čáíóúĄąŽžĘę¬źČş«»░▒▓│┤ÁÂĚŞ╣║╗╝Żż┐└┴┬├─┼Ăă╚╔╩╦╠═╬¤đĐĎËďŇÍÎě┘┌█▄ŢŮ▀ÓßÔŃńňŠšŔÚŕŰýÝţ´­˝˛ˇ˘§÷¸°¨˙űŘř■ ", "cp857": "ÇüéâäàåçêëèïîıÄÅÉæÆôöòûùİÖÜø£ØŞşáíóúñÑĞğ¿®¬½¼¡«»░▒▓│┤ÁÂÀ©╣║╗╝¢¥┐└┴┬├─┼ãÃ╚╔╩╦╠═╬¤ºªÊËÈ�ÍÎÏ┘┌█▄¦Ì▀ÓßÔÒõÕµ�×ÚÛÙìÿ¯´­±�¾¶§÷¸°¨·¹³²■ ", "cp860": "ÇüéâãàÁçêÊèÍÔìÃÂÉÀÈôõòÚùÌÕÜ¢£Ù₧ÓáíóúñÑªº¿Ò¬½¼¡«»░▒▓│┤╡╢╖╕╣║╗╝╜╛┐└┴┬├─┼╞╟╚╔╩╦╠═╬╧╨╤╥╙╘╒╓╫╪┘┌█▄▌▐▀αßΓπΣσµτΦΘΩδ∞φε∩≡±≥≤⌠⌡÷≈°∙·√ⁿ²■ ", "cp861": "ÇüéâäàåçêëèÐðÞÄÅÉæÆôöþûÝýÖÜø£Ø₧ƒáíóúÁÍÓÚ¿⌐¬½¼¡«»░▒▓│┤╡╢╖╕╣║╗╝╜╛┐└┴┬├─┼╞╟╚╔╩╦╠═╬╧╨╤╥╙╘╒╓╫╪┘┌█▄▌▐▀αßΓπΣσµτΦΘΩδ∞φε∩≡±≥≤⌠⌡÷≈°∙·√ⁿ²■ ", "cp863": "ÇüéâÂà¶çêëèïî‗À§ÉÈÊôËÏûù¤ÔÜ¢£ÙÛƒ¦´óú¨¸³¯Î⌐¬½¼¾«»░▒▓│┤╡╢╖╕╣║╗╝╜╛┐└┴┬├─┼╞╟╚╔╩╦╠═╬╧╨╤╥╙╘╒╓╫╪┘┌█▄▌▐▀αßΓπΣσµτΦΘΩδ∞φε∩≡±≥≤⌠⌡÷≈°∙·√ⁿ²■ ", "cp865": "ÇüéâäàåçêëèïîìÄÅÉæÆôöòûùÿÖÜø£Ø₧ƒáíóúñÑªº¿⌐¬½¼¡«¤░▒▓│┤╡╢╖╕╣║╗╝╜╛┐└┴┬├─┼╞╟╚╔╩╦╠═╬╧╨╤╥╙╘╒╓╫╪┘┌█▄▌▐▀αßΓπΣσµτΦΘΩδ∞φε∩≡±≥≤⌠⌡÷≈°∙·√ⁿ²■ "};
/* Reads dBase, FoxPro and Clipper tables in the browser. Nothing is sent anywhere. */
const OF=(()=>{
const LD={1:'cp437',2:'cp850',3:'windows-1252',4:'macintosh',8:'cp865',9:'cp437',10:'cp850',11:'cp437',13:'cp437',14:'cp850',15:'cp437',16:'cp850',17:'cp437',18:'cp850',19:'shift_jis',20:'cp850',21:'cp437',22:'cp850',23:'cp865',24:'cp437',25:'cp437',26:'cp850',27:'cp437',28:'cp863',29:'cp850',31:'cp852',34:'cp852',35:'cp852',36:'cp860',37:'cp850',38:'cp866',55:'cp850',64:'cp852',77:'gbk',78:'euc-kr',79:'big5',80:'windows-874',87:'windows-1252',88:'windows-1252',89:'windows-1252',100:'cp852',101:'cp866',102:'cp865',103:'cp861',106:'cp737',107:'cp857',120:'big5',121:'euc-kr',122:'gbk',123:'shift_jis',124:'windows-874',125:'windows-1255',126:'windows-1256',134:'cp737',135:'cp852',136:'cp857',150:'x-mac-cyrillic',200:'windows-1250',201:'windows-1251',202:'windows-1254',203:'windows-1253',204:'windows-1257'};
const VER={2:'FoxBASE',3:'dBase III+',4:'dBase 7',5:'dBase V',0x30:'Visual FoxPro',0x31:'Visual FoxPro',0x32:'Visual FoxPro',0x43:'dBase IV',0x63:'dBase IV',0x83:'dBase III+',0x8b:'dBase IV',0x8c:'dBase 7',0xcb:'dBase IV',0xf5:'FoxPro 2',0xfb:'FoxBASE'};
const ENC=['utf-8','big5','gbk','shift_jis','euc-jp','euc-kr','windows-1251','cp866','koi8-r','windows-1250','cp852','windows-1252','cp850','cp437','cp860','cp865','windows-1253','cp737','windows-1254','cp857','windows-1255','windows-1256','windows-874','windows-1257','big5-hkscs'];
const MB={'big5':1,'big5-hkscs':1,'gbk':1,'shift_jis':1,'euc-jp':1,'euc-kr':1,'utf-8':1};
const cache={};const enc8=new TextEncoder();
function td(e){return cache[e]||(cache[e]=new TextDecoder(e==='cp866'?'ibm866':e==='big5-hkscs'?'big5':e))}
/* one string, st collects damage: st.bad unreadable, st.cut half characters, st.own custom-made characters */
function dec(b,a,z,enc,st){
  while(z>a&&(b[z-1]===32||b[z-1]===0))z--;
  let i=a;for(;i<z;i++)if(b[i]>127)break;
  if(i===z){let s='';for(let k=a;k<z;k+=4096)s+=String.fromCharCode.apply(null,b.subarray(k,Math.min(z,k+4096)));return s.includes('\0')?s.replace(/\0/g,''):s}
  if(DOS[enc]){const t=DOS[enc];let s='';for(let k=a;k<z;k++){const c=b[k];if(c>127){const h=t[c-128];if(h==='\ufffd'&&st)st.bad++;s+=h}else if(c)s+=String.fromCharCode(c)}return s}
  if(enc==='big5'){let s='',k=a,from=a;const flush=e=>{if(e>from)s+=td('big5').decode(b.subarray(from,e))};
    while(k<z){const c=b[k];if(c<129){k++;continue}
      if(k+1>=z){flush(k);if(st)st.cut++;from=k=z;break}
      const v=c<<8|b[k+1];
      if(c<0xa1||c>=0xfa||(v>=0xc6a1&&v<=0xc8fe)){flush(k);s+='['+v.toString(16).toUpperCase().padStart(4,'0')+']';if(st)st.own++;k+=2;from=k;continue}
      k+=2}
    flush(z);if(st)for(const h of s)if(h==='\ufffd')st.bad++;return s.replace(/\0/g,'')}
  let s=td(enc).decode(b.subarray(a,z));
  if(MB[enc]&&s.endsWith('\ufffd')&&b[z-1]>127){let n=0;for(let k=z-1;k>=a&&b[k]>127;k--)n++;const one=enc==='shift_jis'&&b[z-1]>=0xa1&&b[z-1]<=0xdf;if(!one&&(enc==='utf-8'||n%2)){s=s.slice(0,-1);if(st)st.cut++}}
  if(st&&s.includes('\ufffd'))for(const h of s)if(h==='\ufffd')st.bad++;
  return s.includes('\0')?s.replace(/\0/g,''):s}
const S={};for(const k in FREQ){S[k]=new Map([...FREQ[k]].map((c,i)=>[c,1-i/FREQ[k].length*.7]))}
const LAT=new Map();[['éáíóñüöäåß',1],['ãçøæ',.96],['àèêúùòìëâôîïõ',.88],['ÉÁÍÓÑÜÖÄÅÃÇØÆ',.86],['ûœÿÀÈÊÚÙÒÌËÂÔÎÏÕÛŒ',.72]].forEach(([k,v])=>[...k].forEach(c=>LAT.set(c,v)));
const CE=new Map(),TR=new Map(),BAL=new Map();const put=(m,k,v)=>[...k].forEach(c=>m.has(c)||m.set(c,v));
put(CE,'ąęłśżőűěřůčšžăşţ',.99);put(CE,'ćńźďňťîâĄĘŁŚŻŐŰĚŘŮČŠŽĂŞŢ',.92);put(CE,'áéíóúýöüäßÁÉÍÓÚÝÖÜÄĆŃŹĎŇŤÎÂđĐ',.84);
put(TR,'ğış',1);put(TR,'İĞŞ',.94);put(TR,'çöüÇÖÜ',.9);put(BAL,'āēīšžųėū',.97);put(BAL,'ģķļņčąęįõŠŽĀĒĪŲĖŪČ',.84);put(BAL,'ĢĶĻŅĄĘĮÕäöüÄÖÜ',.78);
const FIT={ce:['ąćęłńóśźż','áčďéěíňóřšťúůýžäľĺŕô','áéíóöőúüű','ăâîşţ','čćđšž'],bal:['āčēģīķļņšūž','ąčęėįšųūž','äöõüšž'],tr:['çğıöşüâîû'],w:['àâçéèêëîïôùûüÿœæ','äöüßé','áéíóúüñ','áâãàçéêíóôõú','àèéìíòóù','åäöé','æøåéö','ëéèïöüáó','áðéíóúýþæö']};
const FG={'windows-1250':'ce',cp852:'ce','windows-1257':'bal','windows-1254':'tr',cp857:'tr','windows-1252':'w',cp850:'w',cp437:'w',cp860:'w',cp865:'w'};
function fit(enc,txt){const g=FIT[FG[enc]];if(!g)return 1;const L=(txt.join('').toLowerCase().match(/[\u00c0-\u024f]/g)||[]);if(!L.length)return 1;return Math.max(...g.map(a=>L.filter(c=>a.includes(c)).length/L.length))}
const strip=s=>s.replace(/[\x00-\x7f]/g,'');
function score(rows,enc){let n=0,g=0,bad=0,k=0,txt=[];
  for(const r of rows){const st={bad:0,cut:0,own:0};const s=dec(r,0,r.length,enc,st);txt.push(s);bad+=st.bad*2+st.own+st.cut*.15;
    const c=strip(s.replace(/\[[0-9A-F]{4}\]/g,''));n+=[...c].length;
    for(let i=0;i<s.length;i++){const h=s[i],o=h.charCodeAt(0);if(o<128)continue;if(o>=0x80&&o<0xa0){bad+=2;continue}if(o>=0xe000&&o<0xf900){bad+=1.5;continue}
      const p=s[i-1]||' ',q=s[i+1]||' ';let v=0;
      if(enc==='big5'||enc==='big5-hkscs')v=S.tw.get(h)||(/[　-〿！-～]/.test(h)?.5:/[\u4e00-\u9fff]/.test(h)?.12:-.2);
      else if(enc==='gbk')v=S.cn.get(h)||(/[　-〿！-～]/.test(h)?.5:/[\u4e00-\u9fff]/.test(h)?.1:-.2);
      else if(enc==='shift_jis'||enc==='euc-jp'){if(/[ぁ-んァ-ヶー]/.test(h)){v=1;k++}else if(/[ｦ-ﾟ]/.test(h))v=/[ｦ-ﾟ]/.test(p)&&/[ｦ-ﾟ]/.test(q)?.5:.1;else v=S.ja.get(h)||(/[　-〿！-～]/.test(h)?.5:/[\u4e00-\u9fff]/.test(h)?.1:-.2)}
      else if(enc==='euc-kr')v=S.ko.get(h)||(/[가-힣]/.test(h)?.35:/[　-〿！-～]/.test(h)?.4:/[\u4e00-\u9fff]/.test(h)?.05:-.2);
      else if(enc==='utf-8')v=1.3;
      else if(enc==='windows-1251'||enc==='cp866'||enc==='koi8-r'){if(/[а-яё]/.test(h))v=/[А-ЯЁ]/.test(q)?-.6:/[a-z]/i.test(p+q)?-.3:/[оаеинтсрвл]/.test(h)?1.08:.85;else if(/[А-ЯЁ]/.test(h))v=/[а-яё]/.test(p)?-.8:/[a-z]/i.test(p+q)?-.3:/[А-ЯЁ]/.test(p)&&/[а-яё]/.test(q)?.1:/[ОАЕИНТСРВЛ]/.test(h)?1.0:.75;else if(/[іїєґўІЇЄҐЎ№«»–—]/.test(h))v=.4;else v=-.7}
      else if(enc==='windows-1253'||enc==='cp737')v=/[α-ωάέήίόύώς]/.test(h)?(/[Α-Ω]/.test(q)?-.5:/[a-z]/i.test(p+q)?-.3:.95):/[Α-ΩΆΈΉΊΌΎΏ]/.test(h)?(/[α-ω]/.test(p)?-.6:/[a-z]/i.test(p+q)?-.3:.88):-.6;
      else if(enc==='windows-1255')v=/[א-ת]/.test(h)?(/[a-z]/i.test(p+q)?-1:.98):-.5;
      else if(enc==='windows-1256')v=/[ء-ي]/.test(h)?(/[a-z]/i.test(p+q)?-1:.98):-.5;
      else if(enc==='windows-874')v=/[ก-ฺเ-๎]/.test(h)?(/[a-z0-9]/i.test(p+q)?-1:/[ัิ-ฺ็-๎]/.test(h)&&!/[ก-ฮ่-๋ิ-ฺั]/.test(p)?-1.2:.95):-.5;
      else{const near=/[a-zß-ÿāăąćčďđēęěğīłńňœřśşšťūůźżž]/i.test(p)||/[a-zß-ÿāăąćčďđēęěğīłńňœřśşšťūůźżž]/i.test(q);
        const lower=h!==h.toUpperCase(),clash=!lower&&h!==h.toLowerCase()&&/[a-z]/.test(p);
        if(enc==='windows-1250'||enc==='cp852'){v=CE.get(h)||-.6;if(v>.9)k++}else if(enc==='windows-1254'||enc==='cp857'){v=TR.get(h)||(LAT.has(h)?.55:-.6);if(/[ğışİĞŞ]/.test(h))k++}else if(enc==='windows-1257'){v=BAL.get(h)||-.6;if(v>.9)k++}
        else v=LAT.get(h)||(h==='…'?.8:/[–—‘’“”•]/.test(h)?.9:/[°ºª²³½¼§€£®©™«»¿¡]/.test(h)?.45:-.6);
        if(clash)v-=1.1;else if(lower&&/[A-Z]/.test(q)&&/[a-z]/.test(p))v-=.7;else if(v>0&&!near&&!/[°ºª²³½¼§€£®©™–—‘’“”•…«»¿¡]/.test(h))v-=.5;
        if(enc==='cp437')v-=.03;if(enc==='cp850')v-=.01;if(enc==='cp860'||enc==='cp865')v-=.035}
      g+=v}}
  let r=n?(g-bad)/Math.max(n,1):-9;if(MB[enc]&&enc!=='utf-8'&&!bad&&n>=6)r+=.25;if((enc==='shift_jis'||enc==='euc-jp')&&!k)r-=.35;if(['windows-1250','cp852','windows-1254','cp857','windows-1257'].includes(enc)&&!k)r-=.25;if(enc==='big5-hkscs')r-=.05;if(enc==='euc-kr'&&!bad&&n>=10){const w=strip(txt.join('')).replace(/[　-〿！-～]/g,'');if((w.match(/[가-힣]/g)||[]).length>=w.length*.97)r+=.45}if(FG[enc]){r-=(1-fit(enc,txt))*1.3;if(FG[enc]!=='w')r-=.12/Math.sqrt(n||1)}
  return{enc,r,bad,txt}}
function guess(rows){if(!rows.length)return[{enc:'windows-1252',r:1,txt:[]}];
  const R=ENC.map(e=>score(rows,e));R.sort((a,b)=>b.r-a.r);return R}
const iso=(y,m,d)=>{const t=new Date(Date.UTC(y,m-1,d));t.setUTCFullYear(y);return t.getUTCFullYear()===y&&t.getUTCMonth()===m-1&&t.getUTCDate()===d};
const p2=n=>String(n).padStart(2,'0');
function jd(j){let l=j+68569,n=Math.floor(4*l/146097);l-=Math.floor((146097*n+3)/4);const i=Math.floor(4000*(l+1)/1461001);l=l-Math.floor(1461*i/4)+31;const k=Math.floor(80*l/2447),d=l-Math.floor(2447*k/80);l=Math.floor(k/11);return[100*(n-49)+i+l,k+2-12*l,d]}
/* a .dbf whose first 32 bytes are damaged ("Not a table"): the column list behind them is enough to work the header out again. Used only when the header as it stands does not fit the rows */
const FIXED=new WeakSet();
const flags=(b,hl,rl)=>{const n=Math.floor((b.length-hl)/rl);if(!(rl>1)||hl<33||n<1)return 0;const s=Math.max(1,Math.floor(n/2000));let k=0,g=0;for(let i=0;i<n;i+=s){const x=b[hl+i*rl];k++;if(x===32||x===42)g++}return g/k};
function rebuild(buf,memoBuf){const b=new Uint8Array(buf);if(b.length<66)return null;let p=32,rl=1,vfp=false,memo=false,cnt=0;
  while(p+32<=b.length&&b[p]>32&&b[p]!==127&&cnt<255){const t=String.fromCharCode(b[p+11]);if(!'CNDLMFIBYTGOPVQW0'.includes(t))break;let e=p;while(e<p+11&&b[e])e++;if(e-p>10)break;let ok=true;for(let k=p;k<e;k++)if(b[k]<33)ok=false;const len=b[p+16]+(t==='C'?b[p+17]*256:0);if(!ok||!len||(t==='D'&&len!==8)||(t==='L'&&len!==1))break;rl+=len;cnt++;if('IYTVQW0'.includes(t))vfp=true;if(t==='M')memo=true;p+=32}
  if(!cnt||rl>65500)return null;let best=[0,0];for(const h of[p+1,p+264,p+2,...Array.from({length:600},(_,i)=>p+3+i)]){const f=flags(b,h,rl);if(f>best[0]+.001)best=[f,h];if(f===1)break}if(best[0]<.97)return null;
  const hl=best[1];let n=Math.floor((b.length-hl)/rl);if(hl===p+264)vfp=true;const m=memoBuf&&memoBuf.byteLength>=24?new DataView(memoBuf):null;const fpt=m&&m.getUint16(6)>0&&Math.abs(m.getUint32(0)*m.getUint16(6)-memoBuf.byteLength)<=Math.max(m.getUint16(6)*2,1024);
  return{hl,rl,n,ver:vfp?0x30:!memo?3:fpt?0xf5:m&&m.getUint16(20,true)>0&&m.getUint16(20,true)%64===0?0x8b:0x83}}
function dbf(buf,memoBuf,name){let T=null,er=null,x=null;const b=new Uint8Array(buf);if(!FIXED.has(buf)){try{T=dbf0(buf,memoBuf,name)}catch(e){er=e}if(er&&er.message==='small')throw er}
  x=rebuild(buf,memoBuf);if(!x){if(er)throw er;return T}
  const v=new DataView(buf);if(T){const h=v.getUint16(8,true),l=v.getUint16(10,true);if(l===x.rl||flags(b,h,l)>=.97&&T.count*2>x.n)return T}
  b.fill(0,0,32);b[0]=x.ver;b[1]=100;b[2]=b[3]=1;v.setUint32(4,x.n,true);v.setUint16(8,x.hl,true);v.setUint16(10,x.rl,true);FIXED.add(buf);T=dbf0(buf,memoBuf,name);T.fixed=true;return T}
function dbf0(buf,memoBuf,name){
  const b=new Uint8Array(buf),v=new DataView(buf);if(b.length<33)throw Error('small');
  const ver=b[0];let head,rl,hl,p,step,F=[];
  if(ver===2){head=v.getUint16(1,true);rl=v.getUint16(6,true);hl=521;p=8;step=16}
  else{head=v.getUint32(4,true);hl=v.getUint16(8,true);rl=v.getUint16(10,true);p=32;step=32;if((ver&7)===4){p=68;step=48}}
  if(!(ver in VER)&&!(hl>32&&rl>1&&hl<b.length+1))throw Error('notdbf');
  if(rl<1||hl<33&&ver!==2)throw Error('notdbf');
  const fox=[0x30,0x31,0x32].includes(ver);
  while(p+step<=b.length&&p<hl&&b[p]!==13&&b[p]!==0){
    const nl=step===48?32:11;let e=p;while(e<p+nl&&b[e])e++;let nm=[...b.subarray(p,e)];
    const o=p+nl;const f={nb:Uint8Array.from(nm),type:String.fromCharCode(b[o]).toUpperCase(),len:step===48?b[o+1]:step===16?b[o+1]:b[p+16],dec:step===48?b[o+2]:step===16?0:b[p+17],flag:step===32?b[p+18]:0};
    F.push(f);p+=step}
  if(!F.length||F.some(f=>!/[A-Z0@+]/.test(f.type)))throw Error('notdbf');
  let sum=1+F.reduce((a,f)=>a+f.len,0);
  if(sum!==rl){const alt=1+F.reduce((a,f)=>a+f.len+(f.type==='C'?f.dec*256:0),0);if(alt===rl)F.forEach(f=>{if(f.type==='C'){f.len+=f.dec*256;f.dec=0}})}
  let off=1;F.forEach(f=>{f.off=off;off+=f.len});const layout=off===rl;
  const nullField=fox?F.find(f=>f.type==='0'):null;if(nullField){let bit=0;F.forEach(f=>{if(f.type==='V'||f.type==='Q')f.vb=bit++;if(f.flag&2)f.nbit=bit++})}
  const C=F.filter(f=>f.type!=='0'&&!(fox&&f.flag&1));
  let room=b.length-hl;let real=Math.max(0,Math.floor(room/rl+((room%rl)>=rl-1?1:0)));if(real>head){let r=head;while(r<real&&(b[hl+r*rl]===32||b[hl+r*rl]===42)&&b[hl+r*rl+1]!==0x1a)r++;real=r}
  const m=memoBuf?new Uint8Array(memoBuf):null,mv=memoBuf?new DataView(memoBuf):null;
  /* the file stops in the middle of a row: that row is not in the table, but say so and show what is left of it */
  const lo=hl+real*rl;let hi=b.length;while(hi>lo&&b[hi-1]===0x1a)hi--;const cutRow=hi-lo>8&&hi-lo<rl-1&&(b[lo]===32||b[lo]===42)&&(head>real||head===0||FIXED.has(buf));
  const ZT=C.filter(f=>'CNFDL'.includes(f.type)&&!(fox&&f.flag&4));
  let mode=null,bs=512;const need=C.some(f=>'MGPBOW'.includes(f.type)&&!(fox&&f.type==='B')&&f.type!=='O');
  if(m){if([0x30,0x31,0x32,0xf5,0xfb].includes(ver)){mode='fpt';bs=mv.getUint16(6)||512}else if(ver===0x83||ver===3){mode='dbt3'}else{mode='dbt4';bs=mv.getUint16(20,true)||mv.getUint16(4,true)||512;if(bs%64)bs=512}}
  const T={kind:'dbf',name:name||'table',ver,version:VER[ver]||'dBase',head,real,need,memo:!!m,layout,enc:null,ld:LD[step===16?0:b[29]]||null,cols:C.map(f=>({type:f.type,len:f.len,dec:f.dec})),bytes:b.length};
  function memo(n,st,bin){if(!m||!n)return'';const at=n*bs;if(at>=m.length){if(st)st.memo++;return''}
    if(mode==='fpt'){const t=mv.getUint32(at),l=mv.getUint32(at+4);const z=at+8+l;if(z>m.length||l>5e7){if(st)st.memo++;return''}if(t===0&&l===0||t!==0&&!bin)hole(m,at+(l?8:0),l?z:at+8,st);return bin||t===0?`<binary ${l} bytes>`:dec(m,at+8,z,T.enc,st)}
    if(mode==='dbt4'){if(mv.getUint32(at)===0x0008ffff||m[at]===255&&m[at+1]===255){const l=mv.getUint32(at+4,true);const z=at+l;if(z>m.length||l<8){if(st)st.memo++;return''}if(!bin)hole(m,at+8,z,st);return bin?`<binary ${l-8} bytes>`:dec(m,at+8,z,T.enc,st)}}
    let z=at;while(z<m.length&&m[z]!==0x1a)z++;hole(m,at,z,st);return dec(m,at,z,T.enc,st)}
  function cell(f,o,st){const a=o+f.off,z=Math.min(a+f.len,b.length);
    if(nullField&&f.nbit!==undefined){const nb=b[o+nullField.off+(f.nbit>>3)];if(nb>>(f.nbit&7)&1)return''}
    switch(f.type){
    case'C':return dec(b,a,z,T.enc,st);
    case'V':case'Q':{let e=z;if(nullField&&f.vb!==undefined&&(b[o+nullField.off+(f.vb>>3)]>>(f.vb&7)&1))e=a+b[z-1];return f.type==='Q'?`<binary ${e-a} bytes>`:dec(b,a,e,T.enc,st)}
    case'N':case'F':{let s='';for(let k=a;k<z;k++)if(b[k]>32)s+=String.fromCharCode(b[k]);if(!s)return'';if(s[0]==='*'){if(st)st.over++;return''}s=s.replace(',','.');if(!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)){if(s==='.'||s==='-')return'';if(st)st.num++;return s}return s.replace(/^([-+]?)\./,'$10.').replace(/^\+/,'')}
    case'L':{const c=String.fromCharCode(b[a]).toUpperCase();return c==='T'||c==='Y'?'TRUE':c==='F'||c==='N'?'FALSE':''}
    case'D':{let s='';for(let k=a;k<z;k++)if(b[k]>32)s+=String.fromCharCode(b[k]);if(!s||/^0+$/.test(s))return'';if(/^\d{8}$/.test(s)&&iso(+s.slice(0,4),+s.slice(4,6),+s.slice(6)))return s.slice(0,4)+'-'+s.slice(4,6)+'-'+s.slice(6);if(st)st.date++;return s}
    case'M':case'G':case'P':case'W':{let n;if(f.len===4)n=v.getUint32(a,true);else{let s='';for(let k=a;k<z;k++)s+=String.fromCharCode(b[k]);n=parseInt(s)||0}if(n&&!m){if(st)st.nomemo++;return''}return memo(n,st,f.type!=='M')}
    case'B':if(fox||f.len===8&&ver!==0x8b){return z-a===8?String(+v.getFloat64(a,true).toPrecision(15)):''}{let s='';for(let k=a;k<z;k++)s+=String.fromCharCode(b[k]);const n=parseInt(s)||0;return n?memo(n,st,true):''}
    case'O':{const h=new Uint8Array(8);for(let k=0;k<8;k++)h[k]=b[a+k];if(h.every(x=>!x))return'';if(h[0]&128)h[0]^=128;else for(let k=0;k<8;k++)h[k]^=255;return String(+new DataView(h.buffer).getFloat64(0).toPrecision(15))}
    case'I':if((ver&7)===4){const u=v.getUint32(a);return u?String((u^0x80000000)|0):''}return String(v.getInt32(a,true));
    case'+':{const u=v.getUint32(a);return String((u^0x80000000)|0)}
    case'Y':{const n=v.getBigInt64(a,true),g=n<0n,q=g?-n:n;return(g?'-':'')+q/10000n+'.'+String(q%10000n).padStart(4,'0')}
    case'T':case'@':{let j,ms;if(f.type==='@'){const h=new Uint8Array(8);for(let k=0;k<8;k++)h[k]=b[a+k];if(h.every(x=>!x))return'';if(h[0]&128)h[0]^=128;const t=new DataView(h.buffer).getFloat64(0)-86400000;const day=Math.floor(t/86400000);j=day+1721425;ms=t-day*86400000}else{j=v.getInt32(a,true);ms=v.getInt32(a+4,true)}if(!j||j<1721425||j>5373484){if(j&&j!==0x20202020&&st)st.date++;return''}const[y,mo,d]=jd(j);const s=Math.round(ms/1000);return`${String(y).padStart(4,'0')}-${p2(mo)}-${p2(d)} ${p2(Math.floor(s/3600))}:${p2(Math.floor(s/60)%60)}:${p2(s%60)}`}
    }return dec(b,a,z,T.enc,st)}
  /* text samples that hold non-English bytes */
  T.sample=(max=300,any)=>{const out=[],seen=new Set();const cf=C.filter(f=>f.type==='C'||f.type==='V');const stepr=Math.max(1,Math.floor(real/3000));
    const push=(x)=>{let z=x.length;while(z&&(x[z-1]===32||x[z-1]===0))z--;if(!z)return;let hi=0;for(let k=0;k<z;k++)if(x[k]>127)hi++;if(!hi)return;const key=x.subarray(0,z).join();if(seen.has(key))return;seen.add(key);out.push(x.slice(0,z))};
    for(let i=0;i<real&&out.length<max;i+=stepr)if(any||T.junk(i)<0)for(const f of cf){const a=hl+i*rl+f.off;push(b.subarray(a,Math.min(a+f.len,b.length)))}
    if(out.length<20&&m){const mf=C.filter(f=>f.type==='M');for(let i=0;i<real&&out.length<max;i+=stepr)for(const f of mf){const a=hl+i*rl+f.off;let n;if(f.len===4)n=v.getUint32(a,true);else n=parseInt(String.fromCharCode(...b.subarray(a,a+f.len)))||0;if(!n)continue;const at=n*bs+(mode==='dbt3'?0:8);if(at<m.length){const lim=mode==='dbt3'?at+120:Math.min(at+120,mode==='fpt'?at+mv.getUint32(at-4):at-8+mv.getUint32(at-4,true));let z=at;while(z<m.length&&z<lim&&m[z]!==0x1a&&m[z]!==0)z++;push(m.subarray(at,z))}}}
    return out};
  T.nonText=()=>{};
  T.names=()=>C.map(f=>dec(f.nb,0,f.nb.length,T.enc)||'field');
  T.row=(i,st)=>{const o=hl+i*rl;const r=C.map(f=>cell(f,o,st));r.del=b[o]===0x2a;return r};
  /* zero bytes inside text and number columns: some programs fill with them, so checker() only calls it damage when very few rows have them */
  T.zero=i=>{const o=hl+i*rl;for(let q=0;q<ZT.length;q++){const f=ZT[q],a=o+f.off,z=Math.min(a+f.len,b.length);for(let k=a;k<z;k++)if(b[k]===0)return C.indexOf(f)}return-1};
  if(cutRow)T.half=()=>C.filter(f=>lo+f.off+f.len<=hi||f.type==='C'&&lo+f.off<hi).map(f=>'CNFDL'.includes(f.type)?cell(lo+f.off+f.len<=hi?f:{...f,len:hi-lo-f.off},lo,null):'').filter(x=>x);
  T.sized=mode!=='dbt3';T.wiped=()=>wiped(b,i=>hl+i*rl,real,rl,C);
  /* a row starts with a space or a star; anything else, or several control codes in its texts, was put there by something that is not a database program */
  const TX=C.filter(f=>f.type==='C');T.junk=i=>{const o=hl+i*rl;if(b[o]&&b[o]!==0x20&&b[o]!==0x2a)return 0;let c=0;for(const f of TX)for(let k=o+f.off;k<o+f.off+f.len;k++)if(ctl(b[k])&&++c>2)return C.indexOf(f);return-1};
  settle(T);T.count=real;checker(T,C,i=>b[hl+i*rl]===0x2a,(f,i,st)=>cell(f,hl+i*rl,st));
  return T}
/* Paradox .DB tables, memo text in the .MB file beside them */
const PV={3:'Paradox 3',4:'Paradox 3.5',5:'Paradox 4',6:'Paradox 4',7:'Paradox 4',8:'Paradox 4',9:'Paradox 4',10:'Paradox 5',11:'Paradox 5',12:'Paradox 7'};
const PT={1:'C',2:'D',3:'I',4:'I',5:'N',6:'N',9:'L',12:'M',13:'G',14:'M',15:'G',16:'G',20:'C',21:'@',22:'+',23:'N',24:'G'};
const PCP={437:'cp437',850:'cp850',852:'cp852',857:'cp857',860:'cp860',861:'cp861',863:'cp863',865:'cp865',866:'cp866',737:'cp737',932:'shift_jis',936:'gbk',949:'euc-kr',950:'big5',874:'windows-874',1250:'windows-1250',1251:'windows-1251',1252:'windows-1252',1253:'windows-1253',1254:'windows-1254',1255:'windows-1255',1256:'windows-1256',1257:'windows-1257'};
function isPx(b,size=b.length){if(b.length<0x58||![0,2].includes(b[4])||!(b[5]>=1&&b[5]<=32)||!(b[0x39]>=3&&b[0x39]<=12))return false;const v=new DataView(b.buffer,b.byteOffset),h=v.getUint16(2,true),n=v.getUint16(0x21,true);return h>=0x60&&h<=size&&n>0&&n<=255&&v.getUint16(0,true)>0}
function px(buf,memoBuf,name){
  const b=new Uint8Array(buf),v=new DataView(buf);if(!isPx(b))throw Error('notdbf');
  const rl=v.getUint16(0,true),hl=v.getUint16(2,true),bl=b[5]*1024,head=v.getUint32(6,true),ver=b[0x39],n=v.getUint16(0x21,true),four=ver>=5;
  const e1=v.getUint32(0x25,true),lock=four?v.getUint32(0x5c,true)!==0:e1!==0;if(lock)throw Error('pxpw');
  let p=four?0x78:0x58;const F=[];for(let i=0;i<n;i++){const t=b[p],z=b[p+1];p+=2;if(!PT[t])throw Error('pxtype');F.push({t,type:PT[t],len:t===23?17:z,dec:t===23?z:0})}
  let off=0;F.forEach(f=>{f.off=off;off+=f.len});if(off!==rl)throw Error('notdbf');
  p+=4+4*n;let q0=p+(ver>=12?261:79);
  /* names: right place first, then the neighbours some versions use */
  const names=at=>{const o=[];for(let i=0;i<n;i++){let e=at;while(e<hl&&b[e])e++;if(e===at||e-at>25&&ver<13&&e-at>40)return null;o.push(b.slice(at,e));at=e+1}return o};
  let N=null;for(const c of[q0,p+79,p+261,p+271])if(!N)N=names(c);if(!N)N=F.map((f,i)=>enc8.encode('field'+(i+1)));F.forEach((f,i)=>f.nb=N[i]);
  let at=q0;N.forEach(x=>at+=x.length+1);at+=2*n;let sort='';while(at<hl&&b[at]&&sort.length<20)sort+=String.fromCharCode(b[at++]);
  /* follow the chain of blocks */
  const R=[],nb=Math.floor((b.length-hl+bl-1)/bl),seen=new Set();let k=v.getUint16(0x0e,true),broken=false;
  const per=Math.floor((bl-6)/rl),sick=[],none=(o,n)=>{for(let i=0;i<n;i++)if(b[o+i])return false;return true};
  const take=k=>{const o=hl+(k-1)*bl;if(o+6>b.length)return 0;const a=v.getInt16(o+4,true);
    /* the six bytes in front of a block are wiped or nonsense: keep its place, look at the rows themselves later */
    if(a%rl||a/rl>=per||a< -rl){sick.push([o,R.length,0]);return 0}if(none(o,6)&&per>1)sick.push([o,R.length+1,1]);if(a>=0)for(let r=0;r<=a/rl;r++){const x=o+6+r*rl;if(x+rl<=b.length&&6+(r+1)*rl<=bl)R.push(x);else broken=true}return v.getUint16(o,true)};
  while(k&&k<=nb&&!seen.has(k)){seen.add(k);k=take(k)}
  if(R.length<head){const free=new Set();let f=four?v.getUint16(0x4d,true):0;while(f&&f<=nb&&!free.has(f)){free.add(f);f=v.getUint16(hl+(f-1)*bl,true)}
    for(let i=1;i<=nb&&R.length<head;i++)if(!seen.has(i)&&!free.has(i))take(i)}
  for(const[o,at,from]of sick.reverse()){let z=Math.min(per,Math.floor((b.length-o-6)/rl));while(z>from&&none(o+6+(z-1)*rl,rl))z--;const more=[];for(let r=from;r<z&&R.length+more.length<head;r++)more.push(o+6+r*rl);R.splice(at,0,...more)}
  const m=memoBuf?new Uint8Array(memoBuf):null,mv=memoBuf?new DataView(memoBuf):null,BL=[12,13,14,15,16];
  const cp=four?v.getUint16(0x6a,true):0,win=/ANSI|WIN|^DB.*[UW]S0$|^[A-Z]{2,4}ANSI/i.test(sort);
  let need=false;outer:for(const x of R)for(const f of F)if(BL.includes(f.t)){const e=x+f.off+f.len-10;if(v.getUint32(e+4,true)>f.len-10){need=true;break outer}}
  const T={kind:'px',name:name||'table',ver,version:PV[ver]||'Paradox',head,real:R.length,need,memo:!!m,layout:!broken,sort,enc:null,ld:win?'windows-1252':PCP[cp]||(ver<10?"cp437":null),cols:F.map(f=>({type:f.type,len:BL.includes(f.t)?60:f.t===2?10:f.t===20?8:f.t===21?19:f.len,dec:f.dec})),bytes:b.length};
  /* where a memo lives: [array, start, length] */
  function blob(f,x,st){const e=x+f.off+f.len-10,lead=f.len-10,len=v.getUint32(e+4,true),mo=v.getUint32(e,true);if(!len)return null;
    if(len<=lead)return[b,x+f.off,len];if(!m){if(st)st.nomemo++;return lead?[b,x+f.off,lead,1]:null}
    const ix=mo&255,o=mo-ix;if(o+16>m.length){if(st)st.memo++;return null}let a;
    if(ix===255&&m[o]===2)a=o+9;else if(m[o]===3){const e2=o+12+5*ix;if(e2+5>m.length||!m[e2]){if(st)st.memo++;return null}a=o+m[e2]*16}else{if(st)st.memo++;return null}
    if(f.t===16)a+=8;if(a+len-(f.t===16?8:0)>m.length){if(st)st.memo++;return null}return[m,a,len]}
  const be=(a,l)=>{let z=true;const h=new Uint8Array(l);for(let i=0;i<l;i++){h[i]=b[a+i];if(h[i])z=false}if(z)return null;return h};
  const dbl=h=>{if(h[0]&128)h[0]^=128;else for(let i=0;i<8;i++)h[i]^=255;return new DataView(h.buffer).getFloat64(0)};
  const day=(j,st)=>{if(j<1||j>3652059){if(st)st.date++;return''}const[y,mo,d]=jd(j+1721425);return`${String(y).padStart(4,'0')}-${p2(mo)}-${p2(d)}`};
  function cell(f,x,st){const a=x+f.off;let h;
    switch(f.t){
    case 1:{let z=a;while(z<a+f.len&&b[z])z++;return dec(b,a,z,T.enc,st)}
    case 2:h=be(a,4);if(!h)return'';return day(((h[0]^128)<<24|h[1]<<16|h[2]<<8|h[3])|0,st);
    case 3:h=be(a,2);return h?String(((h[0]^128)<<24|h[1]<<16)>>16):'';
    case 4:case 22:h=be(a,4);return h?String(((h[0]^128)<<24|h[1]<<16|h[2]<<8|h[3])|0):'';
    case 5:case 6:{h=be(a,8);if(!h)return'';const d=dbl(h);if(!isFinite(d)){if(st)st.num++;return''}let s=String(+d.toPrecision(15));const e=s.match(/^(-?)(\d)\.?(\d*)e([-+])(\d+)$/);if(e&&+e[5]<40)s=e[1]+(e[4]==='-'?'0.'+'0'.repeat(e[5]-1)+e[2]+e[3]:e[2]+e[3].padEnd(+e[5],'0').slice(0,+e[5])+(e[3].length>+e[5]?'.'+e[3].slice(+e[5]):''));return s==='-0'?'0':s}
    case 9:return b[a]?(b[a]&127?'TRUE':'FALSE'):'';
    case 20:{h=be(a,4);if(!h)return'';const s=Math.round((((h[0]^128)<<24|h[1]<<16|h[2]<<8|h[3])>>>0)/1000);return`${p2(Math.floor(s/3600))}:${p2(Math.floor(s/60)%60)}:${p2(s%60)}`}
    case 21:{h=be(a,8);if(!h)return'';const t=Math.round(dbl(h)/1000),d=Math.floor(t/86400),s=t-d*86400,y=day(d,st);return y&&`${y} ${p2(Math.floor(s/3600))}:${p2(Math.floor(s/60)%60)}:${p2(s%60)}`}
    case 23:{h=be(a,17);if(!h)return'';const g=!(h[0]&128);let s='';for(let i=1;i<17;i++){const y=g?h[i]^255:h[i];if((y>>4)>9||(y&15)>9){if(st)st.num++;return''}s+=(y>>4)+''+(y&15)}const c=f.dec;s=s.slice(0,32-c).replace(/^0+(?=\d)/,'')+(c?'.'+s.slice(32-c):'');return(g&&/[1-9]/.test(s)?'-':'')+s}
    case 24:{h=be(a,f.len);return h?[...h].map(x=>x.toString(16).padStart(2,'0')).join(''):''}
    case 12:case 14:{const r=blob(f,x,st);if(!r)return'';if(f.t===12&&!r[3])hole(r[0],r[1],r[1]+r[2],st);if(f.t===14&&!r[3]){let z=r[1]+r[2],o=r[1];const w=r[0];return dec(w,o,z,T.enc,st)}return dec(r[0],r[1],r[1]+r[2],T.enc,st)+(r[3]?'…':'')}
    default:{const l=v.getUint32(a+f.len-6,true);return l?`<binary ${l} bytes>`:''}}}
  T.sample=(max=300,any)=>{const o=[],sn=new Set(),stepr=Math.max(1,Math.floor(R.length/3000));const push=x=>{let z=x.length;while(z&&(x[z-1]===32||x[z-1]===0))z--;let hi=0;for(let k=0;k<z;k++)if(x[k]>127)hi++;if(!hi)return;const y=x.slice(0,z),key=y.join();if(sn.has(key))return;sn.add(key);o.push(y)};
    for(let i=0;i<R.length&&o.length<max;i+=stepr)if(any||T.junk(i)<0)for(const f of F)if(f.t===1){let a=R[i]+f.off,z=a;while(z<a+f.len&&b[z])z++;push(b.subarray(a,z))}
    if(o.length<20)for(let i=0;i<R.length&&o.length<max;i+=stepr)for(const f of F)if(f.t===12){const r=blob(f,R[i]);if(r)push(r[0].subarray(r[1],r[1]+Math.min(r[2],120)))}
    if(!o.length)N.forEach(x=>push(x));return o};
  T.nonText=()=>{};T.names=()=>F.map(f=>dec(f.nb,0,f.nb.length,T.enc)||'field');
  T.row=(i,st)=>{const r=F.map(f=>cell(f,R[i],st));r.del=false;return r};
  T.sized=true;T.wiped=()=>wiped(b,i=>R[i],R.length,rl,F);
  /* a counter column fills itself, it is never empty */
  const auto=F.filter(f=>f.t===22);T.zero=i=>{for(const f of auto)if(none(R[i]+f.off,f.len))return F.indexOf(f);return-1};
  /* bytes no Paradox ever writes there: letters again after a gap of zeros, control codes, numbers beyond all sense */
  const tl=F.reduce((a,f)=>a+(f.t===1?f.len:0),0),lim=tl>40?2:tl>16?1:0;T.junk=i=>{const x=R[i];let c=0;for(let j=0;j<n;j++){const f=F[j],a=x+f.off;if(f.t===1){let k=a,z=a+f.len,q=0;for(;k<z;k++)if(!b[k])q++;else{if(q>2)return j;q=0;if(ctl(b[k])&&++c>lim)return j}}
      else if(f.t===4||f.t===22){if(!b[a]&&(b[a+1]||b[a+2]||b[a+3]))return j}
      else if(f.t===5||f.t===6){const h=be(a,8);if(h){const d=Math.abs(dbl(h));if(d>1e200||d&&d<1e-200)return j}}
      else if(f.t===9){if(b[a]&&b[a]!==128&&b[a]!==129)return j}}return-1};
  settle(T);T.count=R.length;checker(T,F,i=>false,(f,i,st)=>cell(f,R[i],st));return T}
/* a note with zero bytes in it lost those letters. Some programs do put zeros in their notes: checker() drops this when many notes have them */
function hole(m,a,z,st){if(!st)return;st.notes=(st.notes||0)+1;let g=0;for(let k=a;k<z;k++)if(!m[k])g++;if(g){st.hole++;st.gap=g}}
/* control codes no text needs; 20 and 21 are the paragraph signs of the DOS alphabet */
const ctl=x=>x&&x<32&&(x<9||x>13)&&x!==20&&x!==21;
/* pieces of 512 bytes, the unit a disk loses, that hold only zeros. An empty column is zeros too, so a piece only counts when the columns under it are hardly ever empty in the other rows */
function wiped(b,at,n,rl,F){const out=new Map(),S=512,Z=new Map();if(n<8)return out;let id=0,was=-2;for(let s=0;s*S<b.length;s++){let k=s*S;const z=Math.min(k+S,b.length);while(k<z&&!b[k])k++;if(k<z)continue;if(was!==s-1)id++;was=s;Z.set(s,id)}if(!Z.size)return out;
  const hit=[],free=[];for(let i=0;i<n;i++){const x=at(i);let q=0;for(let s=Math.floor(x/S);s<=Math.floor((x+rl-1)/S);s++)if(Z.has(s)){q=1;break}if(q)hit.push(i);else free.push(i)}if(!hit.length||free.length<4)return out;
  const step=Math.max(1,Math.floor(free.length/4000)),C=F.map(()=>0);let m=0;for(let q=0;q<free.length;q+=step){m++;const x=at(free[q]);F.forEach((f,j)=>{for(let k=x+f.off;k<x+f.off+f.len;k++)if(b[k])return;C[j]++})}
  const rate=C.map(c=>Math.log((c+1)/(m+2))),E={},rows=[];for(const i of hit){const x=at(i);let low=0,first=-1,r=0;F.forEach((f,j)=>{const a=x+f.off,e=a+f.len;let all=true,some=false;for(let s=Math.floor(a/S);s<=Math.floor((e-1)/S);s++)if(Z.has(s)){some=true;r=Z.get(s)}else all=false;if(some&&(first<0||all&&rate[j]<low))first=j;if(all&&rate[j]<low)low=rate[j]});if(first>=0){E[r]=(E[r]||0)+low;rows.push([i,first,r])}}
  for(const[i,j,r]of rows)if(E[r]<-9)out.set(i,j);return out}
/* choose the character set, shared by both readers */
function settle(T){let rows=T.sample();if(!rows.length)rows=T.sample(300,1);/* text with control codes in it was overwritten: it must not decide the alphabet */const fine=rows.filter(x=>!x.some(ctl));if(fine.length)rows=fine;T.guess=guess(rows);T.samples=rows;T.ascii=!rows.length;let best=T.guess[0].enc;const L=T.ld;
  if(L&&!T.ascii){const g=T.guess.find(x=>x.enc===L);if(g&&g.r>T.guess[0].r-.18&&g.bad<=T.guess[0].bad+1)best=L;else if(!g&&T.guess[0].r<.5)best=L}
  T.enc=T.best=best;T.setEnc=e=>{T.enc=e}}
function checker(T,C,isDel,get){T.check=async tick=>{const keys=['bad','cut','own','over','num','date','memo','nomemo','hole'],st=Object.fromEntries(keys.map(k=>[k,0])),c={live:0,del:0,ex:[]},N=T.names(),enc=T.enc,Z=[],J=[],W=T.wiped?T.wiped():new Map();let t=Date.now();
  for(let i=0;i<T.real;i++){if(isDel(i))c.del++;else c.live++;if(T.junk&&J.length<=T.real*.05+1&&!W.has(i)){const j=T.junk(i);if(j>=0)J.push([i+1,j])}if(T.zero&&Z.length<=T.real*.02+1&&!W.has(i)){const j=T.zero(i);if(j>=0)Z.push([i+1,j])}for(let j=0;j<C.length;j++){const was=keys.map(k=>st[k]);const s=get(C[j],i,st);if(c.ex.length<5000)keys.forEach((k,q)=>{if(st[k]!==was[q])c.ex.push([i+1,N[j],k,k==='hole'?`[wiped: ${st.gap} zero bytes] ${s}`:s])})}
    if((i&255)===0&&Date.now()-t>40){if(tick&&tick(i/T.real)===false)return null;await new Promise(r=>setTimeout(r));t=Date.now();if(T.enc!==enc)return null}}
  if(Z.length&&T.real>=8&&Z.length<=Math.max(1,T.real*.02)){c.zero=Z.length;for(const[i,j]of Z)if(c.ex.length<5000)c.ex.push([i,N[j],'zero',get(C[j],i-1,null)])}
  const few=st.hole<=Math.max(1,(st.notes||0)*(T.sized?.6:.3));c.ex=c.ex.filter(x=>x[2]!=='hole'||few&&(x[2]='memo'));if(few)st.memo+=st.hole;delete st.hole;delete st.notes;delete st.gap;
  if(W.size){c.zero=(c.zero||0)+W.size;for(const[i,j]of W)if(c.ex.length<5000)c.ex.push([i+1,N[j],'zero',get(C[j],i,null)])}
  if(J.length&&T.real>=8&&J.length<=Math.max(1,T.real*.05)){c.junk=J.length;for(const[i,j]of J)if(c.ex.length<5000)c.ex.push([i,N[j],'junk',get(C[j],i-1,null)])}
  if(T.half){c.half=1;c.ex.push([T.real+1,'','half',T.half().join(', ')])}
  return Object.assign(c,st)}}
/* a whole folder comes from one old program, so its tables share one alphabet: guess from all the text together, and let a table keep its own only when the shared one clearly does not fit */
function pool(Ts){Ts=Ts.filter(T=>T.kind!=='access'&&!T.ascii&&T.samples);if(Ts.length<2)return null;const s=[],ld={},mid=Ts.map(T=>T.samples.length).sort((a,b)=>a-b)[Ts.length>>1],cap=Math.max(8,mid*4);for(let i=0;i<cap&&s.length<500;i++)for(const T of Ts)if(T.samples[i])s.push(T.samples[i]);for(const T of Ts)if(T.ld)ld[T.ld]=(ld[T.ld]||0)+1;
  const P={ld:(Object.entries(ld).sort((a,b)=>b[1]-a[1])[0]||[null])[0],sample:()=>s};settle(P);if(Ts.filter(T=>T.guess[0].enc===P.enc).length<Math.max(1,Ts.length*.08))return null;
  for(const T of Ts){const g=T.guess.find(x=>x.enc===P.enc);if(g&&T.guess[0].r-g.r<=(T.samples.length<12?.55:.035)){T.setEnc(P.enc);T.best=P.enc}}return P.enc}
/* what a file is, judged by its first bytes and its size, never by its name */
function looks(b,size){const s=String.fromCharCode(...b.subarray(0,24));if(b[0]===0&&b[1]===1&&/^(Standard (Jet|ACE) DB|Jet System DB)/.test(s.slice(4)))return'jet';if(s.startsWith('PK\x03\x04')||s.startsWith('PK\x05\x06'))return'zip';
  if(/^(Rar!|7z\xbc\xaf|MSCF|\x60\xea|\x1f\x8b)/.test(s)||/^..-l[hz][0-9ds]-/s.test(s))return'arc';if(s.startsWith('SQLite format 3'))return'sqlite';if(b[0]===0xd0&&b[1]===0xcf)return'ole';
  if(b.length<66)return null;const v=new DataView(b.buffer,b.byteOffset,b.length),hl=v.getUint16(8,true),rl=v.getUint16(10,true),n=v.getUint32(4,true);
  if(b[0]in VER&&b[0]!==2&&hl>=65&&rl>1&&hl<=size+1&&hl+n*rl<=size+rl+2&&b[2]<=12&&b[3]<=31){const p=(b[0]&7)===4?[68,100]:[32,43];if(/[A-Za-z_\x80-\xff]/.test(String.fromCharCode(b[p[0]]))&&/[A-Z0@+]/.test(String.fromCharCode(b[p[1]])))return'dbf'}
  return isPx(b,size)?'px':null}
async function inflate(part,us){const run=async st=>{const out=[];let k=0,bad=false;const rd=st.pipeThrough(new DecompressionStream('deflate-raw')).getReader();try{for(;;){const{done,value}=await rd.read();if(done)break;out.push(value);k+=value.length;if(k>2e9)throw Error('big')}}catch(e){if(e.message==='big')throw e;bad=true}
    const d=new Uint8Array(k);let o=0;for(const x of out){d.set(x,o);o+=x.length}return{d,bad}};
  let r=await run(part.stream());if(r.bad){const step=part.size>4e7?65536:512;let p=0;const s=await run(new ReadableStream({async pull(c){if(p>=part.size)return c.close();c.enqueue(new Uint8Array(await part.slice(p,p+=step).arrayBuffer()))}}));if(s.d.length>r.d.length)r=s}return us!=null&&r.d.length>us?r.d.slice(0,us):r.d}
/* the end of the .zip is gone (a copy that stopped half way): walk the entries from the front */
async function walkZip(blob){if(blob.size>1.5e9)throw Error('zipcut');const b=new Uint8Array(await blob.arrayBuffer()),v=new DataView(b.buffer),L=[],sig=(p,k)=>b[p]===0x50&&b[p+1]===0x4b&&b[p+2]===k&&b[p+3]===k+1;let p=0;
  while(p+30<=b.length&&L.length<1e5){if(!sig(p,3)){if(sig(p,1))break;p++;continue}const flag=v.getUint16(p+6,true),nl=v.getUint16(p+26,true),xl=v.getUint16(p+28,true),x={flag,mth:v.getUint16(p+8,true),crc:v.getUint32(p+14,true),cs:v.getUint32(p+18,true),us:v.getUint32(p+22,true),off:p,raw:b.slice(p+30,p+30+nl)},a=p+30+nl+xl;if(!nl||nl>1024||a>b.length)break;
    if(flag&8||x.cs===0xffffffff){let q=a;while(q<b.length&&!sig(q,3)&&!sig(q,1)&&!(b[q]===0x50&&b[q+1]===0x4b&&b[q+2]===7&&b[q+3]===8))q++;x.cs=q-a;x.us=null;x.crc=q+8<=b.length&&b[q+2]===7?v.getUint32(q+4,true):null}
    L.push(x);p=a+x.cs}
  if(!L.length)throw Error('zipcut');L.cut=true;return L}
/* list what a .zip holds. Entries are unpacked one at a time, when asked for */
async function unzip(blob){const get=async(a,z)=>new Uint8Array(await blob.slice(a,z).arrayBuffer());let L;try{L=await listZip(blob,get)}catch(e){if(e.message!=='zipcut')throw e;L=await walkZip(blob)}
  const odd=L.filter(x=>!(x.flag&0x800)&&x.raw.some(b=>b>127)).map(x=>x.raw),en=odd.length?guess(odd.slice(0,200))[0].enc:'cp437';
  const out=L.map(x=>{const path=dec(x.raw,0,x.raw.length,x.flag&0x800?'utf-8':en).replace(/\\/g,'/').replace(/^\/+/,''),cut=path.lastIndexOf('/');
    return{name:path.slice(cut+1),dir:cut<0?'':path.slice(0,cut),size:x.us==null?x.cs:x.us,isDir:path.endsWith('/')||path==='',locked:!!(x.flag&1),old:![0,8].includes(x.mth),
      async ab(){if(x.flag&1)throw Error('zippw');if(![0,8].includes(x.mth))throw Error('zipold');if(x.us>2e9)throw Error('big');const h=await get(x.off,x.off+30),hv=new DataView(h.buffer);if(h.length<30||hv.getUint32(0,true)!==0x04034b50)throw Error('zipbad');const a=x.off+30+hv.getUint16(26,true)+hv.getUint16(28,true),part=blob.slice(a,a+x.cs);let d;
        d=x.mth?await inflate(part,x.us):new Uint8Array(await part.arrayBuffer());if(!d.length&&x.us)throw Error('zipbad');
        this.hurt=x.crc==null||((crc(d)^0xffffffff)>>>0)!==x.crc||x.us!=null&&d.length!==x.us;return d.buffer}}}).filter(x=>!x.isDir&&!/^__MACOSX(\/|$)/.test(x.dir)&&!x.name.startsWith('._'));out.cut=!!L.cut;return out}
async function listZip(blob,get){const size=blob.size,U32=0xffffffff;const from=Math.max(0,size-65557),t=await get(from,size),tv=new DataView(t.buffer);let e=t.length-22;while(e>=0&&tv.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw Error('zipcut');
  let n=tv.getUint16(e+10,true),cl=tv.getUint32(e+12,true),co=tv.getUint32(e+16,true);const big=(v,o)=>v.getUint32(o,true)+v.getUint32(o+4,true)*4294967296;
  if((n===0xffff||cl===U32||co===U32)&&e>=20&&tv.getUint32(e-20,true)===0x07064b50){const o=big(tv,e-12),h=await get(o,o+56),hv=new DataView(h.buffer);if(h.length<56||hv.getUint32(0,true)!==0x06064b50)throw Error('zipcut');n=big(hv,32);cl=big(hv,40);co=big(hv,48)}
  const c=await get(co,co+cl),v=new DataView(c.buffer),L=[];let p=0;for(let i=0;i<n&&p+46<=c.length&&v.getUint32(p,true)===0x02014b50;i++){const nl=v.getUint16(p+28,true),xl=v.getUint16(p+30,true),ml=v.getUint16(p+32,true),x={flag:v.getUint16(p+8,true),mth:v.getUint16(p+10,true),crc:v.getUint32(p+16,true),cs:v.getUint32(p+20,true),us:v.getUint32(p+24,true),off:v.getUint32(p+42,true),raw:c.slice(p+46,p+46+nl)};
    for(let q=p+46+nl,end=q+xl;q+4<=end;){const id=v.getUint16(q,true),ln=v.getUint16(q+2,true);if(id===1){let o=q+4;for(const k of['us','cs','off'])if(x[k]===U32&&o+8<=q+4+ln){x[k]=big(v,o);o+=8}}q+=4+ln}
    L.push(x);p+=46+nl+xl+ml}
  if(!L.length&&n)throw Error('zipcut');return L}
/* writers */
const q=s=>/[",\r\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;
async function csv(T,keep,tick){const parts=['\ufeff'+T.names().map(q).join(',')+(keep?',_deleted':'')+'\r\n'];let buf='',t=Date.now(),n=0;
  for(let i=0;i<T.count;i++){const r=T.row(i);if(r.del&&!keep)continue;buf+=r.map(q).join(',')+(keep?','+(r.del?'TRUE':''):'')+'\r\n';n++;if(buf.length>1e6){parts.push(buf);buf=''}if((i&511)===0&&Date.now()-t>40){tick&&tick(i/T.count);await new Promise(r=>setTimeout(r));t=Date.now()}}
  parts.push(buf);return{blob:new Blob(parts,{type:'text/csv;charset=utf-8'}),rows:n}}
let CT;function crc(u,c=0xffffffff){if(!CT){CT=new Uint32Array(256);for(let n=0;n<256;n++){let k=n;for(let j=0;j<8;j++)k=k&1?0xedb88320^k>>>1:k>>>1;CT[n]=k>>>0}}for(let i=0;i<u.length;i++)c=CT[(c^u[i])&255]^c>>>8;return c>>>0}
async function zip(files){const out=[],cd=[];let off=0;
  for(const f of files){const raw=f.data instanceof Uint8Array?f.data:new Uint8Array(await new Blob(f.data).arrayBuffer());const c=(crc(raw)^0xffffffff)>>>0;let d=raw,mth=0;
    if(typeof CompressionStream!=='undefined'&&raw.length>200){try{d=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());mth=8}catch(e){d=raw;mth=0}}
    const nm=enc8.encode(f.name),h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x800,true);h.setUint16(8,mth,true);h.setUint32(10,0x5c990000,true);h.setUint32(14,c,true);h.setUint32(18,d.length,true);h.setUint32(22,raw.length,true);h.setUint16(26,nm.length,true);
    out.push(h.buffer,nm,d);const e=new DataView(new ArrayBuffer(46));e.setUint32(0,0x02014b50,true);e.setUint16(4,20,true);e.setUint16(6,20,true);e.setUint16(8,0x800,true);e.setUint16(10,mth,true);e.setUint32(12,0x5c990000,true);e.setUint32(16,c,true);e.setUint32(20,d.length,true);e.setUint32(24,raw.length,true);e.setUint16(28,nm.length,true);e.setUint32(42,off,true);cd.push(e.buffer,nm);off+=30+nm.length+d.length}
  const cs=cd.reduce((a,x)=>a+x.byteLength,0),z=new DataView(new ArrayBuffer(22));z.setUint32(0,0x06054b50,true);z.setUint16(8,files.length,true);z.setUint16(10,files.length,true);z.setUint32(12,cs,true);z.setUint32(16,off,true);return new Blob([...out,...cd,z.buffer])}
const X=s=>s.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const NUM='NFIBYO+';
const cn=n=>{let s='';n++;while(n){n--;s=String.fromCharCode(65+n%26)+s;n=Math.floor(n/26)}return s};
const sheetNames=Ts=>{const used=new Set();return Ts.map(T=>{let nm=(T.name.replace(/[\\\/\?\*\[\]:]/g,' ').trim()||'Table').slice(0,31),k=2;const base=nm;while(used.has(nm.toLowerCase()))nm=base.slice(0,28)+' '+k++;used.add(nm.toLowerCase());return nm})};
const fileNames=(Ts,e)=>{const used=new Set(['list'+e]);return Ts.map(T=>{const s=safe(T.name);let n=s+e,k=2;while(used.has(n.toLowerCase()))n=s+' '+k+++e;used.add(n.toLowerCase());return n})};
/* one line per table: where it came from, how many rows were saved, and every problem that was found */
async function survey(Ts,as,keep,tick){const out=[];let done=0;const tot=Ts.reduce((a,t)=>a+t.count,0)||1;for(let i=0;i<Ts.length;i++){const T=Ts[i];const c=T.res&&T.res.enc===T.enc?T.res:await T.check(p=>{tick&&tick((done+p*T.count)/tot)});if(c){c.enc=T.enc;T.res=c}done+=T.count;if(tick&&(i&7)===0){tick(done/tot);await new Promise(r=>setTimeout(r))}
    const z=k=>c?c[k]||0:'?',access=T.kind==='access';out.push([T.name,as[i],T.dir||'',T.file||'',T.version,keep?T.count:c?T.count-(c.del||0):'?',z('del'),access?0:Math.max(0,T.real-T.head),access?z('gone'):Math.max(0,T.head-T.real),T.ascii?'':T.enc,c?z('bad')+z('cell'):'?',z('cut'),z('own'),z('over'),z('num'),z('date'),z('memo'),z('nomemo'),c?z('zero')+z('junk')+z('half'):'?'])}return out}
const listTable=(name,head,rows)=>({kind:'list',name,count:rows.length,cols:head.map((_,j)=>({type:rows.every(r=>typeof r[j]==='number')?'N':'C',len:j<2?26:16})),names:()=>head,row:i=>rows[i].map(v=>typeof v==='string'&&/^[=+@\t\r-]/.test(v)?"'"+v:String(v))});
async function csvs(Ts,keep,head,tick){const as=fileNames(Ts,'.csv'),rows=await survey(Ts,as,keep,p=>tick&&tick(p*.4)),files=[];let k=0;for(const T of Ts){const r=await csv(T,keep,p=>tick&&tick(.4+.5*(k+p)/Ts.length));rows[k][5]=r.rows;files.push({name:as[k++],data:[r.blob]})}
  const l=await csv(listTable('list',head,rows),false);files.unshift({name:'list.csv',data:[l.blob]});return{blob:await zip(files),rows:rows.reduce((a,x)=>a+x[5],0),list:rows}}
async function book(Ts,keep,head,tick){const as=sheetNames([{name:'_list'},...Ts]).slice(1),rows=await survey(Ts,as,keep,p=>tick&&tick(p*.4));rows.forEach(r=>{if(r[5]>1048575)r[5]=1048575});return{blob:await xlsx([listTable('_list',head,rows),...Ts],keep,p=>tick&&tick(.4+.6*p)),rows:rows.reduce((a,x)=>a+x[5],0),list:rows}}
async function xlsx(Ts,keep,tick){const files=[],names=sheetNames(Ts);let tot=Ts.reduce((a,t)=>a+t.count,0)||1,done=0;
  for(const T of Ts){const kp=keep&&T.kind!=='list',H=T.names().concat(kp?['_deleted']:[]);const parts=['<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>'+H.map((h,i)=>`<col min="${i+1}" max="${i+1}" width="${Math.min(40,Math.max(9,h.length+3,(T.cols[i]&&'CV'.includes(T.cols[i].type)?Math.min(T.cols[i].len,34):T.cols[i]&&T.cols[i].type==='M'?34:0)+2))}" customWidth="1"/>`).join('')+'</cols><sheetData><row r="1">'+H.map((h,i)=>`<c r="${cn(i)}1" s="1" t="inlineStr"><is><t>${X(h)}</t></is></c>`).join('')+'</row>'];
    let buf='',r0=1,t=Date.now();const isN=T.cols.map(c=>NUM.includes(c.type));
    for(let i=0;i<T.count;i++){const r=T.row(i);if(r.del&&!keep)continue;if(++r0>1048576){T.cutAt=r0-1;break}buf+=`<row r="${r0}">`;
      for(let j=0;j<r.length;j++){let s=r[j];if(s==='')continue;if(isN[j]&&/^-?\d+(\.\d+)?$/.test(s)&&s.replace(/[-.]/g,'').replace(/^0+/,'').length<=15)buf+=`<c r="${cn(j)}${r0}"><v>${s}</v></c>`;else if(s==='TRUE'||s==='FALSE')buf+=`<c r="${cn(j)}${r0}" t="b"><v>${s==='TRUE'?1:0}</v></c>`;else{if(s.length>32767)s=s.slice(0,32767);buf+=`<c r="${cn(j)}${r0}" t="inlineStr"><is><t xml:space="preserve">${X(s)}</t></is></c>`}}
      if(kp&&r.del)buf+=`<c r="${cn(r.length)}${r0}" t="b"><v>1</v></c>`;buf+='</row>';if(buf.length>1e6){parts.push(buf);buf=''}if((i&511)===0&&Date.now()-t>40){tick&&tick((done+i)/tot);await new Promise(r=>setTimeout(r));t=Date.now()}}
    done+=T.count;parts.push(buf+'</sheetData></worksheet>');files.push({name:`xl/worksheets/sheet${files.length+1}.xml`,data:parts})}
  const n=names.length,rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships',ct='application/vnd.openxmlformats-officedocument.spreadsheetml.',hd='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',pk='http://schemas.openxmlformats.org/package/2006/';
  const add=(name,s)=>files.push({name,data:enc8.encode(hd+s)});
  add('[Content_Types].xml',`<Types xmlns="${pk}content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${ct}sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="${ct}styles+xml"/>${names.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="${ct}worksheet+xml"/>`).join('')}</Types>`);
  add('_rels/.rels',`<Relationships xmlns="${pk}relationships"><Relationship Id="rId1" Type="${rel}/officeDocument" Target="xl/workbook.xml"/></Relationships>`);
  add('xl/workbook.xml',`<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="${rel}"><sheets>${names.map((s,i)=>`<sheet name="${X(s).replace(/"/g,'&quot;')}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`);
  add('xl/_rels/workbook.xml.rels',`<Relationships xmlns="${pk}relationships">${names.map((_,i)=>`<Relationship Id="rId${i+1}" Type="${rel}/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${n+1}" Type="${rel}/styles" Target="styles.xml"/></Relationships>`);
  add('xl/styles.xml',`<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Arial"/></font><font><b/><sz val="11"/><name val="Arial"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs></styleSheet>`);
  return zip(files)}
/* attached files (Access) → one or more zip files, stored one by one so a big database does not fill the memory */
const safe=s=>{s=String(s).replace(/[\\/:*?"<>|\x00-\x1f]/g,'_').replace(/[. ]+$/,'').trim();if(s.length>110){const m=s.match(/\.[^.]{1,8}$/),e=m?m[0]:'';s=s.slice(0,110-e.length)+e}return s||'_'};
/* uncompressed attachments carry no checksum, so look at the first bytes: right kind of file or not */
const SIG={pdf:'25504446',jpg:'ffd8ff',jpeg:'ffd8ff',png:'89504e47',gif:'47494638',zip:'504b',docx:'504b',xlsx:'504b',pptx:'504b',doc:'d0cf11e0',xls:'d0cf11e0',ppt:'d0cf11e0',msg:'d0cf11e0'};
const odd=(d,name,type)=>{const e=((name||'').match(/\.([^.]+)$/)||[,type||''])[1].toLowerCase(),g=SIG[e];if(!d.length)return true;if(!g)return false;const h=[...d.subarray(0,e==='pdf'?1024:4)].map(x=>x.toString(16).padStart(2,'0')).join('');return e==='pdf'?!h.includes(g):!h.startsWith(g)};
async function files(list,prog,cap=1.9e9){const zips=[],rows=[['table','field','row','id','file name','saved as','bytes','result']],used=new Set(),multi=new Map();let out=[],cd=[],off=0,ok=0,bad=0,strange=0,t=Date.now();
  for(const f of list)multi.set(f.table,(multi.get(f.table)||new Set()).add(f.field));
  const put=(name,d)=>{const nm=enc8.encode(name),c=(crc(d)^0xffffffff)>>>0,h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x800,true);h.setUint32(10,0x5c990000,true);h.setUint32(14,c,true);h.setUint32(18,d.length,true);h.setUint32(22,d.length,true);h.setUint16(26,nm.length,true);out.push(new Blob([h.buffer,nm,d]));
    const e=new DataView(new ArrayBuffer(46));e.setUint32(0,0x02014b50,true);e.setUint16(4,20,true);e.setUint16(6,20,true);e.setUint16(8,0x800,true);e.setUint32(12,0x5c990000,true);e.setUint32(16,c,true);e.setUint32(20,d.length,true);e.setUint32(24,d.length,true);e.setUint16(28,nm.length,true);e.setUint32(42,off,true);cd.push(e.buffer,nm);off+=30+nm.length+d.length};
  const end=()=>{const cs=cd.reduce((a,x)=>a+x.byteLength,0),z=new DataView(new ArrayBuffer(22));z.setUint32(0,0x06054b50,true);z.setUint16(8,cd.length/2,true);z.setUint16(10,cd.length/2,true);z.setUint32(12,cs,true);z.setUint32(16,off,true);zips.push(new Blob([...out,...cd,z.buffer]));out=[];cd=[];off=0};
  for(let i=0;i<list.length;i++){const f=list[i];let name=safe(f.name||'file');if(f.type&&!/\.[^.]{1,8}$/.test(name))name+='.'+safe(f.type);const id=f.row?safe(f.id===null||f.id===undefined||f.id===''?'row '+f.row:f.id instanceof Date?f.id.toISOString().slice(0,10):f.id).slice(0,40):'no row';
    const dir=safe(f.table||'other')+(multi.get(f.table).size>1?'/'+safe(f.field):'')+'/';let path=dir+id+' - '+name;for(let k=2;used.has(path.toLowerCase());k++)path=dir+id+' - '+name.replace(/(\.[^.]*)?$/,x=>` (${k})`+x);used.add(path.toLowerCase());
    let d=null,why='saved';try{d=f.read();if(odd(d,f.name,f.type)){strange++;why='saved, but the content does not look like this kind of file'}}catch(e){why=f.url?'link only: '+f.url:'damaged: '+e.message}
    if(d){if(off&&(off+d.length>cap||cd.length/2>=65000))end();put(path,d);ok++}else bad++;
    rows.push([f.table,f.field,f.row||'',f.id instanceof Date?f.id.toISOString().slice(0,10):f.id??'',f.name,d?path:'',d?d.length:'',why]);
    if(Date.now()-t>40){prog&&prog(i/list.length);await new Promise(r=>setTimeout(r));t=Date.now()}}
  put('list.csv',enc8.encode('\ufeff'+rows.map(r=>r.map(v=>{v=String(v??'');if(/^[=+@\t\r-]/.test(v)&&!/^-?[\d.]+$/.test(v))v="'"+v;return/[",\r\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}).join(',')).join('\r\n')+'\r\n'));end();return{zips,ok,bad,strange}}
/* Access 97 keeps text in the code page of the old computer, one for the whole file: same choice as for DBF */
const CP={932:'shift_jis',936:'gbk',949:'euc-kr',950:'big5',874:'windows-874',1250:'windows-1250',1251:'windows-1251',1252:'windows-1252',1253:'windows-1253',1254:'windows-1254',1255:'windows-1255',1256:'windows-1256',1257:'windows-1257'};
const raw8=s=>{let hi=0;const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)if((u[i]=s.charCodeAt(i))>127)hi=1;return hi?u:null};
function old97(R){if(R.txt)return R.txt;const G=R.txt={ld:CP[R.cp]||null,sample(max=300){const out=[],seen=new Set(),push=s=>{const u=typeof s==='string'?raw8(s.slice(0,120).replace(/[ \0]+$/,'')):null;if(!u||seen.has(s))return;seen.add(s);out.push(u)};
    for(const n of R.getTableNames({normalTables:true,systemTables:false,linkedTables:false})){if(/^(~|MSys)/.test(n))continue;try{const t=R.getTable(n),C=t.getColumns(),X=C.filter(c=>c.type==='text'||c.type==='memo').map(c=>c.name);push(n);C.forEach(c=>push(c.name));if(X.length)for(const r of t.getData({columns:X,rowLimit:2000,ignoreCorruptValues:true})){X.forEach(k=>push(r[k]));if(out.length>=max)break}}catch(e){}if(out.length>=max)break}return out}};settle(G);if(G.ld&&R.cp!==1252&&!G.ascii){/* Access itself reads the text with the code page in the header */G.enc=G.best=G.ld}return G}
/* Access table → the same shape */
function access(R,name){const t=R.getTable(name),C=t.getColumns(),G=R.raw?old97(R):null,tx=(s,st)=>{const u=G&&raw8(s);return u?dec(u,0,u.length,G.enc,st):s};let D=null;const ty={long:'I',integer:'I',byte:'I',bigint:'I',currency:'Y',float:'B',double:'B',numeric:'N',datetime:'T',datetimextended:'T',boolean:'L',memo:'M',text:'C'};
  const val=x=>x===null||x===undefined?'':x.db&&x.col?MDB.names(x).join('; '):x instanceof Date?(isNaN(x)?(badD.has(x)||(badD.add(x),lost.cell++),''):x.toISOString().slice(11,19)==='00:00:00'?x.toISOString().slice(0,10):x.toISOString().slice(0,19).replace('T',' ')):typeof x==='boolean'?(x?'TRUE':'FALSE'):typeof x==='object'?(x.length!==undefined&&typeof x!=='string'?(Array.isArray(x)&&x.length&&x[0]&&x[0].name?x.map(a=>a.name).join('; '):Array.isArray(x)?JSON.stringify(x):`<binary ${x.length} bytes>`):JSON.stringify(x)):typeof x==='string'?tx(x):String(x);
  /* 0.15 kept in 4 bytes reads as 0.15000000596: write the shortest number that is the same 4 bytes */
  const f4=v=>{for(let p=1;p<=9;p++){const q=Number(v.toPrecision(p));if(Math.fround(q)===v)return String(q)}return String(v)};
  /* one broken cell must not cost the whole table: read strictly first, then again skipping only what is broken */
  const badD=new WeakSet(),lost={cell:0,gone:0,worn:[]},load=()=>{if(D)return D;MDB.worn=[];try{D=t.getData()}catch(e){MDB.worn=[];const a=[MDB.lost,MDB.rows,MDB.pages];try{D=t.getData({ignoreCorruptValues:true})}catch(e2){D=[];MDB.pages++}lost.cell=MDB.lost-a[0];lost.gone=MDB.pages>a[2]?Math.max(MDB.rows-a[1],t.rowCount-D.length,1):MDB.rows-a[1]}
    /* long empty stretches are normal in some wide tables: then nearly every row has one */
    const w=MDB.worn||[];MDB.worn=null;if(w.some(x=>x[1])||w.length<=Math.max(1,D.length*.02))lost.worn=w.map(x=>x[0]);return D};
  const wear=r=>{if(!r)return r;/* the names of attached files live in a hidden table of their own */if(C.some(c=>c.type==='complex')&&MDB.gone)r.cell+=MDB.gone(R);const N=T.names(),ws=new Set(lost.worn),X=C.map((c,j)=>c.type==='text'||c.type==='memo'?[c.name,j]:0).filter(x=>x),H=[];load().forEach((q,i)=>{if(!ws.has(i))for(const[k,j]of X)if(typeof q[k]==='string'&&q[k].includes('\0')){H.push([i+1,N[j],'memo',''])}});
    if(lost.worn.length){r.zero=lost.worn.length;for(const i of lost.worn)if(r.ex.length<5000)r.ex.push([i+1,N[0],'zero',''])}if(H.length&&H.length<=Math.max(1,D.length*.05)){r.memo+=H.length;r.ex.push(...H.slice(0,5000))}return r};
  const T={kind:'access',get name(){return tx(name)},version:'Access',head:t.rowCount,cols:C.map(c=>({type:ty[c.type]||'C',len:Math.min(c.size||20,60),dec:0,raw:c.type})),ascii:G?G.ascii:true,get enc(){return G?G.enc:'utf-8'},get best(){return G.best},get guess(){return G.guess},get samples(){return G.samples},get count(){return load().length},get real(){return load().length},rowCount:t.rowCount,names:()=>C.map(c=>tx(c.name)),row:i=>{const r=load()[i];const a=C.map(c=>c.type==='float'&&typeof r[c.name]==='number'?f4(r[c.name]):val(r[c.name]));a.del=false;return a},setEnc(e){G&&G.setEnc(e)},check:async()=>({live:load().length,cell:lost.cell,gone:lost.gone,del:0,bad:0,cut:0,own:0,over:0,num:0,date:0,memo:0,nomemo:0,ex:[]})};if(!G||G.ascii){const ck=T.check;T.check=async()=>wear(await ck())}if(G&&!G.ascii){checker(T,C,()=>false,(c,i,st)=>{const x=load()[i][c.name];return typeof x==='string'?tx(x,st):''});const ck=T.check;T.check=async p=>{const r=await ck(p);return r&&wear(Object.assign(r,{cell:lost.cell,gone:lost.gone}))}}return T}
return{csvs,book,dbf,px,isPx,pool,looks,unzip,csv,xlsx,zip,files,access,dec,guess,score,ENC,VER,LD,enc8,q}})();

