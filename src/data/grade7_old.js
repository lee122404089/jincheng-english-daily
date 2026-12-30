
// 人教版（新目标 Go for it!）七年级英语词汇与语法数据
// 以 2012 版义务教育教科书为骨架，兼容 2024 新修订版核心词汇
// 数据按 Unit 的 Section A / Section B 课时组织，可直接 <script src> 加载

window.TEXTBOOK_DATA = window.TEXTBOOK_DATA || {};

window.TEXTBOOK_DATA["7A"] = {
  label: "七年级上册",
  units: [
    {
      id: "7A-S1",
      name: "Starter Unit 1 Good morning!",
      sections: [
        {
          id: "7A-S1-A",
          name: "Section A",
          words: [
            { w: "good", cn: "好的", pos: "adj." },
            { w: "morning", cn: "早晨；上午", pos: "n." },
            { w: "Good morning!", cn: "早上好！", pos: "interj." },
            { w: "hi", cn: "嗨；喂", pos: "interj." },
            { w: "hello", cn: "你好；喂", pos: "interj." },
            { w: "afternoon", cn: "下午", pos: "n." },
            { w: "Good afternoon!", cn: "下午好！", pos: "interj." },
            { w: "evening", cn: "晚上；傍晚", pos: "n." },
            { w: "Good evening!", cn: "晚上好！", pos: "interj." },
            { w: "how", cn: "怎样；如何", pos: "adv." },
            { w: "are", cn: "是", pos: "v." }
          ],
          grammar: [
            { name: "问候语 Good morning / afternoon / evening", note: "上午、下午、晚上的见面问候语，回答也用相同的表达", examples: ["Good morning, Helen!", "Good afternoon, Bob!"] },
            { name: "be 动词 are 的基本用法", note: "主语为 you / we / they 时用 are", examples: ["How are you?", "You are my friend."] }
          ]
        },
        {
          id: "7A-S1-B",
          name: "Section B",
          words: [
            { w: "you", cn: "你；你们", pos: "pron." },
            { w: "How are you?", cn: "你好吗？", pos: "interj." },
            { w: "I", cn: "我", pos: "pron." },
            { w: "am", cn: "是", pos: "v." },
            { w: "fine", cn: "健康的；美好的", pos: "adj." },
            { w: "thanks", cn: "感谢；谢谢", pos: "n." },
            { w: "OK", cn: "好；可以", pos: "interj." },
            { w: "HB", cn: "（铅笔芯）硬黑", pos: "n." },
            { w: "CD", cn: "光盘；激光唱片", pos: "n." },
            { w: "BBC", cn: "英国广播公司", pos: "n." }
          ],
          grammar: [
            { name: "be 动词的一般现在时（am / are）", note: "I 后用 am，you 后用 are；缩写 I'm / you're", examples: ["I am fine, thanks.", "How are you?"] },
            { name: "常见英语缩写词", note: "HB、CD、BBC 等由首字母组成的缩写词", examples: ["This is a CD.", "It is HB pencil."] }
          ]
        }
      ]
    },
    {
      id: "7A-S2",
      name: "Starter Unit 2 What's this in English?",
      sections: [
        {
          id: "7A-S2-A",
          name: "Section A",
          words: [
            { w: "what", cn: "什么", pos: "pron." },
            { w: "is", cn: "是", pos: "v." },
            { w: "this", cn: "这；这个", pos: "pron." },
            { w: "in", cn: "用（表示使用语言、材料等）；以", pos: "prep." },
            { w: "English", cn: "英语；英格兰的；英语的", pos: "n." },
            { w: "in English", cn: "用英语", pos: "adv." },
            { w: "map", cn: "地图", pos: "n." },
            { w: "cup", cn: "杯子", pos: "n." },
            { w: "ruler", cn: "尺；直尺", pos: "n." },
            { w: "pen", cn: "笔；钢笔", pos: "n." },
            { w: "orange", cn: "橙子", pos: "n." }
          ],
          grammar: [
            { name: "what 引导的特殊疑问句", note: "What's this in English? 用来询问某物用英语怎么说", examples: ["What's this in English?", "It's a map."] },
            { name: "介词 in 表示使用某种语言", note: "in English 意为“用英语”，语言名词前用 in", examples: ["Say it in English.", "What's that in English?"] }
          ]
        },
        {
          id: "7A-S2-B",
          name: "Section B",
          words: [
            { w: "jacket", cn: "夹克衫；短上衣", pos: "n." },
            { w: "key", cn: "钥匙", pos: "n." },
            { w: "quilt", cn: "被子；床罩", pos: "n." },
            { w: "it", cn: "它", pos: "pron." },
            { w: "a(an)", cn: "一（人、事、物）", pos: "art." },
            { w: "that", cn: "那；那个", pos: "pron." },
            { w: "spell", cn: "用字母拼；拼写", pos: "v." },
            { w: "please", cn: "请", pos: "interj." },
            { w: "NBA", cn: "（美国）全国篮球协会", pos: "n." },
            { w: "P", cn: "停车场；停车位", pos: "n." },
            { w: "Kg", cn: "千克；公斤", pos: "n." }
          ],
          grammar: [
            { name: "不定冠词 a / an", note: "辅音音素前用 a，元音音素前用 an", examples: ["It's a jacket.", "It's an orange."] },
            { name: "指示代词 this / that", note: "this 指近处，that 指远处；回答时用 it 代替", examples: ["What's that?", "It's a key."] },
            { name: "祈使句 Spell it, please.", note: "please 使请求更礼貌，可放在句首或句末", examples: ["Spell it, please.", "Please spell it."] }
          ]
        }
      ]
    },
    {
      id: "7A-S3",
      name: "Starter Unit 3 What color is it?",
      sections: [
        {
          id: "7A-S3-A",
          name: "Section A",
          words: [
            { w: "color", cn: "颜色", pos: "n." },
            { w: "red", cn: "红色（的）", pos: "adj." },
            { w: "yellow", cn: "黄色（的）", pos: "adj." },
            { w: "green", cn: "绿色（的）", pos: "adj." },
            { w: "blue", cn: "蓝色（的）", pos: "adj." },
            { w: "black", cn: "黑色（的）", pos: "adj." },
            { w: "white", cn: "白色（的）", pos: "adj." },
            { w: "purple", cn: "紫色（的）", pos: "adj." },
            { w: "brown", cn: "棕色（的）；褐色（的）", pos: "adj." },
            { w: "the", cn: "指已提到或易领会到的人或事物", pos: "art." }
          ],
          grammar: [
            { name: "What color is it? 特殊疑问句", note: "用于询问颜色，回答用 It's + 颜色词", examples: ["What color is it?", "It's red and white."] },
            { name: "定冠词 the", note: "表示特指，指双方都知道的人或事物", examples: ["The key is yellow.", "What color is the quilt?"] }
          ]
        },
        {
          id: "7A-S3-B",
          name: "Section B",
          words: [
            { w: "now", cn: "现在；目前", pos: "adv." },
            { w: "see", cn: "理解；明白", pos: "v." },
            { w: "can", cn: "能；会", pos: "v." },
            { w: "say", cn: "说；讲", pos: "v." },
            { w: "my", cn: "我的", pos: "pron." },
            { w: "S", cn: "（尤指服装尺码）小号的", pos: "n." },
            { w: "M", cn: "（尤指服装尺码）中号的", pos: "n." },
            { w: "L", cn: "（尤指服装尺码）大号的", pos: "n." },
            { w: "UFO", cn: "不明飞行物", pos: "n." },
            { w: "CCTV", cn: "中国中央电视台", pos: "n." }
          ],
          grammar: [
            { name: "情态动词 can", note: "can 后接动词原形，表示“能、会”", examples: ["I can say it in English.", "Can you see it?"] },
            { name: "形容词性物主代词 my", note: "my 后面必须接名词，表示“我的……”", examples: ["This is my ruler.", "My jacket is blue."] }
          ]
        }
      ]
    },
    {
      id: "7A-U1",
      name: "Unit 1 My name's Gina.",
      sections: [
        {
          id: "7A-U1-A",
          name: "Section A",
          words: [
            { w: "name", cn: "名字；名称", pos: "n." },
            { w: "nice", cn: "令人愉快的；宜人的", pos: "adj." },
            { w: "to", cn: "常用于原形动词前，表示不定式", pos: "prep." },
            { w: "meet", cn: "遇见；相逢", pos: "v." },
            { w: "too", cn: "也；又；太", pos: "adv." },
            { w: "your", cn: "你的；你们的", pos: "pron." },
            { w: "Ms.", cn: "女士", pos: "n." },
            { w: "his", cn: "他的", pos: "pron." },
            { w: "and", cn: "和；又；而", pos: "conj." },
            { w: "her", cn: "她的", pos: "pron." },
            { w: "yes", cn: "是的；可以", pos: "interj." },
            { w: "she", cn: "她", pos: "pron." },
            { w: "he", cn: "他", pos: "pron." },
            { w: "no", cn: "不；没有；不是", pos: "interj." },
            { w: "not", cn: "不；没有", pos: "adv." },
            { w: "zero", cn: "零", pos: "num." },
            { w: "one", cn: "一", pos: "num." },
            { w: "two", cn: "二", pos: "num." },
            { w: "three", cn: "三", pos: "num." },
            { w: "four", cn: "四", pos: "num." },
            { w: "five", cn: "五", pos: "num." },
            { w: "six", cn: "六", pos: "num." },
            { w: "seven", cn: "七", pos: "num." },
            { w: "eight", cn: "八", pos: "num." },
            { w: "nine", cn: "九", pos: "num." }
          ],
          grammar: [
            { name: "be 动词的一般现在时", note: "I am / you are / he is / she is；否定式在 be 后加 not", examples: ["I am Gina.", "His name is Tom."] },
            { name: "形容词性物主代词 your / his / her", note: "放在名词前修饰名词，表示所属关系", examples: ["What's your name?", "Her name is Linda."] },
            { name: "基数词 0—9", note: "zero 到 nine，用于询问电话号码和年龄", examples: ["My phone number is 555-1234.", "I am nine."] }
          ]
        },
        {
          id: "7A-U1-B",
          name: "Section B",
          words: [
            { w: "telephone", cn: "电话；电话机", pos: "n." },
            { w: "number", cn: "号码；数字", pos: "n." },
            { w: "phone", cn: "电话；电话机", pos: "n." },
            { w: "telephone/phone number", cn: "电话号码", pos: "n." },
            { w: "first", cn: "第一", pos: "num." },
            { w: "first name", cn: "名字", pos: "n." },
            { w: "last", cn: "最后的；末尾的", pos: "adj." },
            { w: "last name", cn: "姓", pos: "n." },
            { w: "friend", cn: "朋友", pos: "n." },
            { w: "China", cn: "中国", pos: "n." },
            { w: "middle", cn: "中间的；中间", pos: "adj." },
            { w: "school", cn: "学校", pos: "n." },
            { w: "middle school", cn: "中学；初中", pos: "n." }
          ],
          grammar: [
            { name: "What's your telephone number?", note: "用 what 询问电话号码，回答用 It's + 数字", examples: ["What's your phone number?", "It's 281-9176."] },
            { name: "first name 与 last name", note: "英语中名在前（first name），姓在后（last name）", examples: ["Her first name is Gina.", "His last name is Smith."] }
          ]
        }
      ]
    },
    {
      id: "7A-U2",
      name: "Unit 2 This is my sister.",
      sections: [
        {
          id: "7A-U2-A",
          name: "Section A",
          words: [
            { w: "sister", cn: "姐；妹", pos: "n." },
            { w: "mother", cn: "母亲；妈妈", pos: "n." },
            { w: "father", cn: "父亲；爸爸", pos: "n." },
            { w: "parent", cn: "父（母）亲", pos: "n." },
            { w: "brother", cn: "兄；弟", pos: "n." },
            { w: "grandmother", cn: "（外）祖母；奶奶；外婆", pos: "n." },
            { w: "grandfather", cn: "（外）祖父；爷爷；外公", pos: "n." },
            { w: "grandparent", cn: "祖父（母）；外祖父（母）", pos: "n." },
            { w: "family", cn: "家；家庭", pos: "n." },
            { w: "those", cn: "那些", pos: "pron." },
            { w: "who", cn: "谁；什么人", pos: "pron." },
            { w: "oh", cn: "哦；啊", pos: "interj." },
            { w: "these", cn: "这些", pos: "pron." },
            { w: "they", cn: "他（她、它）们", pos: "pron." },
            { w: "well", cn: "嗯；好吧", pos: "interj." },
            { w: "have", cn: "有；经受；经历", pos: "v." },
            { w: "day", cn: "一天；一日；白天", pos: "n." },
            { w: "Have a good day!", cn: "（表示祝愿）过得愉快！", pos: "interj." },
            { w: "bye", cn: "再见", pos: "interj." }
          ],
          grammar: [
            { name: "指示代词 this / that / these / those", note: "this/that 后接单数，these/those 后接复数", examples: ["This is my sister.", "These are my brothers."] },
            { name: "who 引导的特殊疑问句", note: "Who's she? 用来询问人物身份", examples: ["Who's she?", "She is my mother."] },
            { name: "人称代词 they", note: "they 指复数的人或物，be 动词用 are", examples: ["They are my grandparents."] }
          ]
        },
        {
          id: "7A-U2-B",
          name: "Section B",
          words: [
            { w: "son", cn: "儿子", pos: "n." },
            { w: "cousin", cn: "堂兄（弟、姐、妹）；表兄（弟、姐、妹）", pos: "n." },
            { w: "grandpa", cn: "（外）祖父；爷爷；外公", pos: "n." },
            { w: "mom", cn: "妈妈", pos: "n." },
            { w: "aunt", cn: "姑母；姨母；伯母；婶母；舅母", pos: "n." },
            { w: "grandma", cn: "（外）祖母；奶奶；外婆", pos: "n." },
            { w: "dad", cn: "爸爸", pos: "n." },
            { w: "uncle", cn: "舅父；叔父；伯父；姑父；姨父", pos: "n." },
            { w: "daughter", cn: "女儿", pos: "n." },
            { w: "here", cn: "这就是；在这里", pos: "adv." },
            { w: "photo", cn: "照片", pos: "n." },
            { w: "of", cn: "属于；关于", pos: "prep." },
            { w: "next", cn: "下一个（的）；接下来（的）", pos: "adj." },
            { w: "picture", cn: "照片；图画", pos: "n." },
            { w: "girl", cn: "女孩", pos: "n." },
            { w: "dog", cn: "狗", pos: "n." }
          ],
          grammar: [
            { name: "名词所有格 's", note: "在人名后加 's 表示“……的”", examples: ["This is my father's brother.", "That is Kate's friend."] },
            { name: "Here is / are ... 句型", note: "用于介绍或展示人或物，单复数与后面名词一致", examples: ["Here is a photo of my family.", "Here are my two brothers."] }
          ]
        }
      ]
    },
    {
      id: "7A-U3",
      name: "Unit 3 Is this your pencil?",
      sections: [
        {
          id: "7A-U3-A",
          name: "Section A",
          words: [
            { w: "pencil", cn: "铅笔", pos: "n." },
            { w: "book", cn: "书", pos: "n." },
            { w: "eraser", cn: "橡皮", pos: "n." },
            { w: "box", cn: "箱；盒", pos: "n." },
            { w: "pencil box", cn: "铅笔盒；文具盒", pos: "n." },
            { w: "schoolbag", cn: "书包", pos: "n." },
            { w: "dictionary", cn: "词典；字典", pos: "n." },
            { w: "his", cn: "他的", pos: "pron." },
            { w: "mine", cn: "我的", pos: "pron." },
            { w: "hers", cn: "她的", pos: "pron." },
            { w: "excuse", cn: "原谅；宽恕", pos: "v." },
            { w: "me", cn: "我（I 的宾格）", pos: "pron." },
            { w: "excuse me", cn: "劳驾；请原谅", pos: "interj." },
            { w: "thank", cn: "感谢；谢谢", pos: "v." },
            { w: "teacher", cn: "老师；教师", pos: "n." },
            { w: "about", cn: "关于", pos: "prep." },
            { w: "What about...?", cn: "……怎么样？……好吗？", pos: "interj." },
            { w: "yours", cn: "你的；你们的", pos: "pron." },
            { w: "for", cn: "为了；给；对", pos: "prep." },
            { w: "thank you for...", cn: "为……而感谢", pos: "interj." },
            { w: "help", cn: "帮助；援助", pos: "v." },
            { w: "welcome", cn: "受欢迎的", pos: "adj." },
            { w: "You're welcome.", cn: "别客气。", pos: "interj." }
          ],
          grammar: [
            { name: "一般疑问句 Is this / that ...?", note: "把 be 动词提前，肯定回答 Yes, it is. 否定回答 No, it isn't.", examples: ["Is this your pencil?", "Yes, it is. / No, it isn't."] },
            { name: "名词性物主代词 mine / yours / hers", note: "相当于“形容词性物主代词 + 名词”，后面不再接名词", examples: ["The pencil is mine.", "Is this book yours?"] },
            { name: "What about ...? 提建议句型", note: "用于询问消息或提出建议，后接名词或动名词", examples: ["What about this dictionary?", "What about asking the teacher?"] }
          ]
        },
        {
          id: "7A-U3-B",
          name: "Section B",
          words: [
            { w: "baseball", cn: "棒球", pos: "n." },
            { w: "watch", cn: "表；手表", pos: "n." },
            { w: "computer", cn: "计算机；电脑", pos: "n." },
            { w: "game", cn: "游戏；运动；比赛", pos: "n." },
            { w: "card", cn: "卡片", pos: "n." },
            { w: "ID card", cn: "学生卡；身份证", pos: "n." },
            { w: "notebook", cn: "笔记本", pos: "n." },
            { w: "ring", cn: "戒指", pos: "n." },
            { w: "bag", cn: "袋；包", pos: "n." },
            { w: "in", cn: "在……里", pos: "prep." },
            { w: "library", cn: "图书馆", pos: "n." },
            { w: "ask", cn: "请求；要求；询问", pos: "v." },
            { w: "ask...for...", cn: "请求；恳求（给予）", pos: "v." },
            { w: "find", cn: "找到；发现", pos: "v." },
            { w: "some", cn: "一些；某些", pos: "adj." },
            { w: "classroom", cn: "教室", pos: "n." },
            { w: "e-mail", cn: "电子邮件", pos: "n." },
            { w: "at", cn: "按照；根据；在（某处或某时）", pos: "prep." },
            { w: "call", cn: "给……打电话", pos: "v." },
            { w: "lost", cn: "遗失；丢失", pos: "adj." },
            { w: "must", cn: "必须", pos: "v." },
            { w: "set", cn: "一套；一副；一组", pos: "n." },
            { w: "a set of", cn: "一套；一副；一组", pos: "n." }
          ],
          grammar: [
            { name: "情态动词 must", note: "must 后接动词原形，表示“必须”", examples: ["I must find my watch.", "You must ask the teacher for help."] },
            { name: "祈使句 Ask ... for ...", note: "以动词原形开头，表示请求或命令", examples: ["Ask your teacher for help.", "Call me at 685-6034."] },
            { name: "介词 in / at 表示地点", note: "in 表示“在……里面”，at 用于具体地点或电话号码前", examples: ["It's in the library.", "E-mail me at maryg2@gmail.com."] }
          ]
        }
      ]
    },
    {
      id: "7A-U4",
      name: "Unit 4 Where's my schoolbag?",
      sections: [
        {
          id: "7A-U4-A",
          name: "Section A",
          words: [
            { w: "where", cn: "在哪里；到哪里", pos: "adv." },
            { w: "table", cn: "桌子", pos: "n." },
            { w: "bed", cn: "床", pos: "n." },
            { w: "bookcase", cn: "书架；书柜", pos: "n." },
            { w: "sofa", cn: "沙发", pos: "n." },
            { w: "chair", cn: "椅子", pos: "n." },
            { w: "on", cn: "在……之上", pos: "prep." },
            { w: "under", cn: "在……之下", pos: "prep." },
            { w: "come", cn: "来；来到", pos: "v." },
            { w: "come on", cn: "快点", pos: "interj." },
            { w: "desk", cn: "书桌", pos: "n." },
            { w: "think", cn: "认为；想；思考", pos: "v." },
            { w: "room", cn: "房间", pos: "n." },
            { w: "their", cn: "他（她、它）们的", pos: "pron." },
            { w: "hat", cn: "帽子", pos: "n." },
            { w: "head", cn: "头", pos: "n." }
          ],
          grammar: [
            { name: "where 引导的特殊疑问句", note: "Where's = Where is，用来询问人或物的位置", examples: ["Where's my schoolbag?", "Where are my books?"] },
            { name: "方位介词 on / in / under", note: "on 在……上，in 在……里，under 在……下", examples: ["The book is on the table.", "The ball is under the chair."] }
          ]
        },
        {
          id: "7A-U4-B",
          name: "Section B",
          words: [
            { w: "yeah", cn: "是的；对", pos: "interj." },
            { w: "know", cn: "知道；了解", pos: "v." },
            { w: "radio", cn: "收音机；无线电广播", pos: "n." },
            { w: "clock", cn: "时钟", pos: "n." },
            { w: "tape", cn: "磁带；录音带；录像带", pos: "n." },
            { w: "player", cn: "播放机", pos: "n." },
            { w: "tape player", cn: "录音机", pos: "n." },
            { w: "model", cn: "模型", pos: "n." },
            { w: "plane", cn: "飞机", pos: "n." },
            { w: "model plane", cn: "飞机模型", pos: "n." },
            { w: "tidy", cn: "整洁的；井井有条的", pos: "adj." },
            { w: "but", cn: "但是", pos: "conj." },
            { w: "our", cn: "我们的", pos: "pron." },
            { w: "everywhere", cn: "处处；到处；各个地方", pos: "adv." },
            { w: "always", cn: "总是", pos: "adv." }
          ],
          grammar: [
            { name: "并列连词 but", note: "but 表示转折，连接两个意思相反的句子", examples: ["I'm tidy, but my brother is not.", "The clock is nice, but it's old."] },
            { name: "频度副词 always", note: "always 表示“总是”，常放在 be 动词之后、实义动词之前", examples: ["My keys are always on the table.", "He always helps me."] }
          ]
        }
      ]
    },
    {
      id: "7A-U5",
      name: "Unit 5 Do you have a soccer ball?",
      sections: [
        {
          id: "7A-U5-A",
          name: "Section A",
          words: [
            { w: "do", cn: "用于构成否定句和疑问句；做；干", pos: "v." },
            { w: "have", cn: "有", pos: "v." },
            { w: "tennis", cn: "网球", pos: "n." },
            { w: "ball", cn: "球", pos: "n." },
            { w: "ping-pong", cn: "乒乓球", pos: "n." },
            { w: "bat", cn: "球棒；球拍", pos: "n." },
            { w: "soccer", cn: "（英式）足球", pos: "n." },
            { w: "soccer ball", cn: "（英式）足球", pos: "n." },
            { w: "volleyball", cn: "排球", pos: "n." },
            { w: "basketball", cn: "篮球", pos: "n." },
            { w: "hey", cn: "嘿；喂", pos: "interj." },
            { w: "let", cn: "让", pos: "v." },
            { w: "us", cn: "我们（we 的宾格）", pos: "pron." },
            { w: "let's", cn: "让我们（一起）", pos: "v." },
            { w: "go", cn: "去；走", pos: "v." },
            { w: "we", cn: "我们", pos: "pron." },
            { w: "late", cn: "迟到", pos: "adj." },
            { w: "has", cn: "有（have 的第三人称单数形式）", pos: "v." },
            { w: "get", cn: "去取（或带来）；得到", pos: "v." },
            { w: "great", cn: "美妙的；伟大的", pos: "adj." }
          ],
          grammar: [
            { name: "一般现在时的一般疑问句 Do you ...?", note: "助动词 Do 提前，肯定回答 Yes, I do. 否定回答 No, I don't.", examples: ["Do you have a soccer ball?", "Yes, I do. / No, I don't."] },
            { name: "have 与 has", note: "主语为第三人称单数时用 has，其余用 have", examples: ["I have a tennis ball.", "She has a volleyball."] },
            { name: "Let's + 动词原形", note: "用来提出建议，意为“让我们……吧”", examples: ["Let's play basketball.", "Let's go!"] }
          ]
        },
        {
          id: "7A-U5-B",
          name: "Section B",
          words: [
            { w: "play", cn: "参加（比赛或活动）；玩耍", pos: "v." },
            { w: "sound", cn: "听起来好像", pos: "v." },
            { w: "interesting", cn: "有趣的", pos: "adj." },
            { w: "boring", cn: "没趣的；令人厌烦的", pos: "adj." },
            { w: "fun", cn: "有趣的；使人快乐的；乐趣", pos: "adj." },
            { w: "difficult", cn: "困难的", pos: "adj." },
            { w: "relaxing", cn: "轻松的", pos: "adj." },
            { w: "watch", cn: "注视；观看", pos: "v." },
            { w: "TV", cn: "电视；电视机", pos: "n." },
            { w: "watch TV", cn: "看电视", pos: "v." },
            { w: "same", cn: "相同的", pos: "adj." },
            { w: "love", cn: "爱；喜爱", pos: "v." },
            { w: "with", cn: "和……在一起；带有；使用", pos: "prep." },
            { w: "sport", cn: "体育运动", pos: "n." },
            { w: "them", cn: "他（她、它）们（宾格）", pos: "pron." },
            { w: "only", cn: "只；仅", pos: "adv." },
            { w: "like", cn: "喜欢；喜爱", pos: "v." },
            { w: "easy", cn: "容易的；不费力的", pos: "adj." },
            { w: "after", cn: "在……以后", pos: "prep." },
            { w: "class", cn: "班级；课", pos: "n." },
            { w: "classmate", cn: "同班同学", pos: "n." }
          ],
          grammar: [
            { name: "形容词作表语", note: "interesting / boring / fun 等形容词放在 be 或 sound 后描述事物", examples: ["That sounds interesting.", "Volleyball is difficult."] },
            { name: "介词 with 表伴随", note: "with 表示“和……一起”或“带有”", examples: ["I play soccer with my friends.", "It's a book with pictures."] },
            { name: "宾格 them", note: "them 是 they 的宾格，作动词或介词的宾语", examples: ["I watch them on TV.", "We like them."] }
          ]
        }
      ]
    },
    {
      id: "7A-U6",
      name: "Unit 6 Do you like bananas?",
      sections: [
        {
          id: "7A-U6-A",
          name: "Section A",
          words: [
            { w: "banana", cn: "香蕉", pos: "n." },
            { w: "hamburger", cn: "汉堡包", pos: "n." },
            { w: "tomato", cn: "西红柿", pos: "n." },
            { w: "ice-cream", cn: "冰激凌", pos: "n." },
            { w: "salad", cn: "沙拉", pos: "n." },
            { w: "strawberry", cn: "草莓", pos: "n." },
            { w: "pear", cn: "梨", pos: "n." },
            { w: "milk", cn: "牛奶", pos: "n." },
            { w: "bread", cn: "面包", pos: "n." },
            { w: "birthday", cn: "生日", pos: "n." },
            { w: "dinner", cn: "（中午或晚上吃的）正餐", pos: "n." },
            { w: "week", cn: "周；星期", pos: "n." },
            { w: "think about", cn: "思考；思索", pos: "v." },
            { w: "food", cn: "食物", pos: "n." },
            { w: "sure", cn: "当然；肯定；一定", pos: "adj." },
            { w: "How about...?", cn: "……怎么样？", pos: "interj." },
            { w: "burger", cn: "汉堡包", pos: "n." },
            { w: "vegetable", cn: "蔬菜", pos: "n." },
            { w: "fruit", cn: "水果", pos: "n." },
            { w: "right", cn: "正确的；适当的", pos: "adj." }
          ],
          grammar: [
            { name: "Do you like ...? 一般疑问句", note: "用来询问对方是否喜欢某物；第三人称用 Does she/he like...?", examples: ["Do you like bananas?", "Does she like salad?"] },
            { name: "可数名词与不可数名词", note: "banana/tomato 等可数，milk/bread 等不可数；可数名词复数加 -s/-es", examples: ["I like apples.", "I don't like milk."] },
            { name: "How about ...? 提建议", note: "后接名词或动名词，用来提出建议或询问情况", examples: ["How about some fruit?", "How about going out?"] }
          ]
        },
        {
          id: "7A-U6-B",
          name: "Section B",
          words: [
            { w: "apple", cn: "苹果", pos: "n." },
            { w: "then", cn: "那么", pos: "adv." },
            { w: "egg", cn: "蛋；鸡蛋", pos: "n." },
            { w: "carrot", cn: "胡萝卜", pos: "n." },
            { w: "rice", cn: "大米；米饭", pos: "n." },
            { w: "chicken", cn: "鸡肉", pos: "n." },
            { w: "so", cn: "（表示因果）所以；那么", pos: "conj." },
            { w: "breakfast", cn: "早餐；早饭", pos: "n." },
            { w: "lunch", cn: "午餐", pos: "n." },
            { w: "star", cn: "星星；明星", pos: "n." },
            { w: "eat", cn: "吃", pos: "v." },
            { w: "well", cn: "好；令人满意地", pos: "adv." },
            { w: "habit", cn: "习惯", pos: "n." },
            { w: "healthy", cn: "健康的", pos: "adj." },
            { w: "really", cn: "非常；确实；真正地", pos: "adv." },
            { w: "question", cn: "问题", pos: "n." },
            { w: "want", cn: "需要；想要", pos: "v." },
            { w: "be", cn: "变成；是", pos: "v." },
            { w: "fat", cn: "肥的；肥胖的", pos: "adj." }
          ],
          grammar: [
            { name: "名词复数变化", note: "一般加 -s；以 o/s/x/ch/sh 结尾加 -es；不规则如 child→children", examples: ["two tomatoes", "three strawberries"] },
            { name: "介词 for 表餐食", note: "for breakfast/lunch/dinner 表示“作为早餐/午餐/晚餐”", examples: ["I like eggs for breakfast.", "What do you like for dinner?"] },
            { name: "want to do sth.", note: "want 后接动词不定式，表示“想要做某事”", examples: ["I want to be healthy.", "She wants to eat an apple."] }
          ]
        }
      ]
    },
    {
      id: "7A-U7",
      name: "Unit 7 How much are these socks?",
      sections: [
        {
          id: "7A-U7-A",
          name: "Section A",
          words: [
            { w: "much", cn: "许多；大量；多少", pos: "adj." },
            { w: "How much...?", cn: "（购物时）……多少钱？", pos: "interj." },
            { w: "sock", cn: "短袜", pos: "n." },
            { w: "T-shirt", cn: "T 恤衫", pos: "n." },
            { w: "shorts", cn: "（pl.）短裤", pos: "n." },
            { w: "sweater", cn: "毛衣", pos: "n." },
            { w: "trousers", cn: "（pl.）裤子", pos: "n." },
            { w: "shoe", cn: "鞋", pos: "n." },
            { w: "skirt", cn: "裙子", pos: "n." },
            { w: "dollar", cn: "元（美国、加拿大等国货币单位，符号为 $）", pos: "n." },
            { w: "big", cn: "大的；大号的", pos: "adj." },
            { w: "small", cn: "小的；小号的", pos: "adj." },
            { w: "short", cn: "短的；矮的", pos: "adj." },
            { w: "long", cn: "长的", pos: "adj." },
            { w: "woman", cn: "（pl. women）女子", pos: "n." },
            { w: "Can I help you?", cn: "我能帮您吗？", pos: "interj." },
            { w: "need", cn: "需要", pos: "v." },
            { w: "look", cn: "看；看上去", pos: "v." },
            { w: "pair", cn: "一双；一对", pos: "n." },
            { w: "take", cn: "买下；拿；取", pos: "v." }
          ],
          grammar: [
            { name: "How much 引导的特殊疑问句", note: "How much is/are ...? 用来询问价格；单数用 is，复数用 are", examples: ["How much is this T-shirt?", "How much are these socks?"] },
            { name: "指示代词 this / these", note: "this 后接单数，these 后接复数", examples: ["This sweater is eight dollars.", "These shoes are ten dollars."] },
            { name: "购物用语 Can I help you?", note: "店员招呼顾客的常用语，顾客可回答 Yes, please.", examples: ["Can I help you?", "Yes, please. I need a skirt."] }
          ]
        },
        {
          id: "7A-U7-B",
          name: "Section B",
          words: [
            { w: "Here you are.", cn: "给你。", pos: "interj." },
            { w: "ten", cn: "十", pos: "num." },
            { w: "eleven", cn: "十一", pos: "num." },
            { w: "twelve", cn: "十二", pos: "num." },
            { w: "thirteen", cn: "十三", pos: "num." },
            { w: "fifteen", cn: "十五", pos: "num." },
            { w: "eighteen", cn: "十八", pos: "num." },
            { w: "twenty", cn: "二十", pos: "num." },
            { w: "thirty", cn: "三十", pos: "num." },
            { w: "Mr.", cn: "先生", pos: "n." },
            { w: "clothes", cn: "（pl.）衣服；服装", pos: "n." },
            { w: "store", cn: "商店", pos: "n." },
            { w: "buy", cn: "购买；买", pos: "v." },
            { w: "sale", cn: "特价销售；出售", pos: "n." },
            { w: "sell", cn: "出售；销售；卖", pos: "v." },
            { w: "all", cn: "所有的；全部的", pos: "adj." },
            { w: "very", cn: "很；非常", pos: "adv." },
            { w: "price", cn: "价格", pos: "n." },
            { w: "boy", cn: "男孩", pos: "n." },
            { w: "a pair of", cn: "一双；一对", pos: "n." }
          ],
          grammar: [
            { name: "基数词 10—30", note: "ten 到 thirty，注意 thirteen/fifteen/eighteen 与 twenty/thirty 的拼写", examples: ["It's twenty dollars.", "I have thirty books."] },
            { name: "a pair of + 复数名词", note: "表示“一双/一副/一条”，作主语时谓语用单数", examples: ["a pair of socks", "This pair of shoes is nice."] },
            { name: "buy 与 sell", note: "buy 是“买（进）”，sell 是“卖（出）”，方向相反", examples: ["I buy a skirt.", "The store sells clothes."] }
          ]
        }
      ]
    },
    {
      id: "7A-U8",
      name: "Unit 8 When is your birthday?",
      sections: [
        {
          id: "7A-U8-A",
          name: "Section A",
          words: [
            { w: "when", cn: "（疑问副词）什么时候", pos: "adv." },
            { w: "month", cn: "月；月份", pos: "n." },
            { w: "January", cn: "一月", pos: "n." },
            { w: "February", cn: "二月", pos: "n." },
            { w: "March", cn: "三月", pos: "n." },
            { w: "April", cn: "四月", pos: "n." },
            { w: "May", cn: "五月", pos: "n." },
            { w: "June", cn: "六月", pos: "n." },
            { w: "July", cn: "七月", pos: "n." },
            { w: "August", cn: "八月", pos: "n." },
            { w: "September", cn: "九月", pos: "n." },
            { w: "October", cn: "十月", pos: "n." },
            { w: "November", cn: "十一月", pos: "n." },
            { w: "December", cn: "十二月", pos: "n." },
            { w: "happy", cn: "愉快的；高兴的", pos: "adj." },
            { w: "Happy birthday!", cn: "生日快乐！", pos: "interj." },
            { w: "old", cn: "年老的；旧的", pos: "adj." },
            { w: "How old...?", cn: "多大年纪？……几岁了？", pos: "interj." },
            { w: "party", cn: "聚会；晚会", pos: "n." },
            { w: "See you!", cn: "再见！", pos: "interj." }
          ],
          grammar: [
            { name: "when 引导的特殊疑问句", note: "When is your birthday? 用来询问日期或时间", examples: ["When is your birthday?", "It's on May 2nd."] },
            { name: "月份名词", note: "一年十二个月，首字母必须大写", examples: ["My birthday is in July.", "Is it in September?"] },
            { name: "How old ...? 询问年龄", note: "回答用 I'm + 数字 + years old.", examples: ["How old are you?", "I'm twelve years old."] }
          ]
        },
        {
          id: "7A-U8-B",
          name: "Section B",
          words: [
            { w: "first", cn: "第一", pos: "num." },
            { w: "second", cn: "第二", pos: "num." },
            { w: "third", cn: "第三", pos: "num." },
            { w: "fifth", cn: "第五", pos: "num." },
            { w: "eighth", cn: "第八", pos: "num." },
            { w: "ninth", cn: "第九", pos: "num." },
            { w: "twelfth", cn: "第十二", pos: "num." },
            { w: "twentieth", cn: "第二十", pos: "num." },
            { w: "test", cn: "测验；检查", pos: "n." },
            { w: "trip", cn: "旅游；旅行", pos: "n." },
            { w: "art", cn: "艺术；美术", pos: "n." },
            { w: "festival", cn: "（音乐、戏剧等的）会演节；节日", pos: "n." },
            { w: "dear", cn: "亲爱的", pos: "adj." },
            { w: "student", cn: "学生", pos: "n." },
            { w: "thing", cn: "东西；事情", pos: "n." },
            { w: "term", cn: "学期", pos: "n." },
            { w: "busy", cn: "忙碌的；无暇的", pos: "adj." },
            { w: "time", cn: "时间", pos: "n." },
            { w: "Have a good time!", cn: "（表示祝福）过得愉快！", pos: "interj." },
            { w: "there", cn: "（在）那里", pos: "adv." }
          ],
          grammar: [
            { name: "序数词 first—twentieth", note: "表示顺序，first/second/third 等，缩写为 1st/2nd/3rd", examples: ["Her birthday is on September 5th.", "It's my twelfth birthday."] },
            { name: "日期表达法", note: "英语日期常用“月份 + 序数词”，具体某天前用介词 on", examples: ["on January 1st", "The art festival is on April 3rd."] }
          ]
        }
      ]
    },
    {
      id: "7A-U9",
      name: "Unit 9 My favorite subject is science.",
      sections: [
        {
          id: "7A-U9-A",
          name: "Section A",
          words: [
            { w: "favorite", cn: "特别喜爱的（人或事物）", pos: "adj." },
            { w: "subject", cn: "学科；科目", pos: "n." },
            { w: "science", cn: "科学", pos: "n." },
            { w: "P.E.", cn: "体育", pos: "n." },
            { w: "music", cn: "音乐；乐曲", pos: "n." },
            { w: "math", cn: "数学", pos: "n." },
            { w: "Chinese", cn: "语文；汉语；汉语的；中国的", pos: "n." },
            { w: "geography", cn: "地理（学）", pos: "n." },
            { w: "history", cn: "历史", pos: "n." },
            { w: "why", cn: "为什么", pos: "adv." },
            { w: "because", cn: "因为", pos: "conj." },
            { w: "Monday", cn: "星期一", pos: "n." },
            { w: "Friday", cn: "星期五", pos: "n." },
            { w: "Saturday", cn: "星期六", pos: "n." },
            { w: "for sure", cn: "无疑；肯定", pos: "adv." }
          ],
          grammar: [
            { name: "What's your favorite subject?", note: "favorite 表示“特别喜爱的”，可修饰名词", examples: ["What's your favorite subject?", "My favorite subject is science."] },
            { name: "why 引导的特殊疑问句与 because", note: "why 问原因，because 引导原因状语从句作答", examples: ["Why do you like math?", "Because it's interesting."] }
          ]
        },
        {
          id: "7A-U9-B",
          name: "Section B",
          words: [
            { w: "free", cn: "空闲的", pos: "adj." },
            { w: "cool", cn: "妙极的；酷的", pos: "adj." },
            { w: "Tuesday", cn: "星期二", pos: "n." },
            { w: "Wednesday", cn: "星期三", pos: "n." },
            { w: "Thursday", cn: "星期四", pos: "n." },
            { w: "Sunday", cn: "星期日", pos: "n." },
            { w: "A.M.", cn: "上午", pos: "n." },
            { w: "P.M.", cn: "下午", pos: "n." },
            { w: "useful", cn: "有用的；有益的", pos: "adj." },
            { w: "from", cn: "（表示开始的时间）从……开始", pos: "prep." },
            { w: "from... to...", cn: "从……到……", pos: "prep." },
            { w: "Mrs.", cn: "太太；夫人", pos: "n." },
            { w: "finish", cn: "完成；做好", pos: "v." },
            { w: "lesson", cn: "课；一节课", pos: "n." },
            { w: "hour", cn: "小时", pos: "n." }
          ],
          grammar: [
            { name: "星期名词 Monday—Sunday", note: "表示星期的名词首字母必须大写", examples: ["I have math on Monday.", "We play sports on Friday afternoon."] },
            { name: "from ... to ... 结构", note: "表示“从……到……”，可指时间或地点", examples: ["We have class from 8:00 to 12:00.", "It's from Monday to Friday."] },
            { name: "finish doing sth.", note: "finish 后接名词或动名词，表示“做完某事”", examples: ["I finish my homework at nine.", "She finishes reading the book."] }
          ]
        }
      ]
    }
  ]
};

window.TEXTBOOK_DATA["7B"] = {
  label: "七年级下册",
  units: [
    {
      id: "7B-U1",
      name: "Unit 1 Can you play the guitar?",
      sections: [
        {
          id: "7B-U1-A",
          name: "Section A",
          words: [
            { w: "guitar", cn: "吉他", pos: "n." },
            { w: "sing", cn: "唱；唱歌", pos: "v." },
            { w: "swim", cn: "游泳", pos: "v." },
            { w: "dance", cn: "跳舞；舞蹈", pos: "v." },
            { w: "draw", cn: "画", pos: "v." },
            { w: "chess", cn: "国际象棋", pos: "n." },
            { w: "play chess", cn: "下国际象棋", pos: "v." },
            { w: "speak", cn: "说（某种语言）；说话", pos: "v." },
            { w: "speak English", cn: "说英语", pos: "v." },
            { w: "join", cn: "参加；加入", pos: "v." },
            { w: "club", cn: "俱乐部；社团", pos: "n." },
            { w: "be good at...", cn: "擅长于……", pos: "v." },
            { w: "tell", cn: "讲述；告诉", pos: "v." },
            { w: "story", cn: "故事；小说", pos: "n." },
            { w: "write", cn: "写作；写字", pos: "v." },
            { w: "show", cn: "演出；节目；给……看；展示", pos: "n." },
            { w: "or", cn: "或者；也不（用于否定句）", pos: "conj." },
            { w: "talk", cn: "说话；交谈", pos: "v." },
            { w: "talk to...", cn: "跟……说", pos: "v." },
            { w: "kungfu", cn: "（中国）功夫", pos: "n." }
          ],
          grammar: [
            { name: "情态动词 can 表能力", note: "can 后接动词原形，无人称和数的变化", examples: ["I can play the guitar.", "She can swim."] },
            { name: "Can you ...? 一般疑问句", note: "把 can 提前，肯定回答 Yes, I can. 否定回答 No, I can't.", examples: ["Can you play chess?", "Yes, I can. / No, I can't."] },
            { name: "球类/棋类运动前不加 the", note: "play chess、play soccer 等运动名词前不加冠词", examples: ["I can play chess.", "They play soccer after school."] }
          ]
        },
        {
          id: "7B-U1-B",
          name: "Section B",
          words: [
            { w: "drum", cn: "鼓", pos: "n." },
            { w: "play the drums", cn: "敲鼓", pos: "v." },
            { w: "piano", cn: "钢琴", pos: "n." },
            { w: "play the piano", cn: "弹钢琴", pos: "v." },
            { w: "violin", cn: "小提琴", pos: "n." },
            { w: "play the violin", cn: "拉小提琴", pos: "v." },
            { w: "also", cn: "也；而且", pos: "adv." },
            { w: "people", cn: "人；人们", pos: "n." },
            { w: "home", cn: "家；活动本部；到家；在家", pos: "n." },
            { w: "be good with...", cn: "善于应付……的；对……有办法", pos: "v." },
            { w: "make", cn: "使成为；制造", pos: "v." },
            { w: "make friends", cn: "结交朋友", pos: "v." },
            { w: "today", cn: "在今天", pos: "adv." },
            { w: "help (sb) with sth", cn: "在某方面帮助（某人）", pos: "v." },
            { w: "center", cn: "中心；中央", pos: "n." },
            { w: "weekend", cn: "周末", pos: "n." },
            { w: "on the weekend", cn: "（在）周末", pos: "adv." },
            { w: "teach", cn: "教；讲授", pos: "v." },
            { w: "musician", cn: "音乐家", pos: "n." }
          ],
          grammar: [
            { name: "乐器前加定冠词 the", note: "play the drums / the piano / the violin，西洋乐器前要加 the", examples: ["I can play the piano.", "Can you play the violin?"] },
            { name: "be good at 与 be good with", note: "be good at 后接技能；be good with 后接人，表示善于相处", examples: ["She is good at singing.", "He is good with children."] },
            { name: "副词 also", note: "also 意为“也”，常放在 be 动词、助动词后或实义动词前", examples: ["I can also dance.", "He is also a musician."] }
          ]
        }
      ]
    },
    {
      id: "7B-U2",
      name: "Unit 2 What time do you go to school?",
      sections: [
        {
          id: "7B-U2-A",
          name: "Section A",
          words: [
            { w: "up", cn: "向上", pos: "adv." },
            { w: "get up", cn: "起床；站起", pos: "v." },
            { w: "dress", cn: "穿衣服；连衣裙", pos: "v." },
            { w: "get dressed", cn: "穿上衣服", pos: "v." },
            { w: "brush", cn: "刷；刷净；刷子", pos: "v." },
            { w: "tooth", cn: "（pl. teeth）牙齿", pos: "n." },
            { w: "shower", cn: "淋浴；淋浴器（间）", pos: "n." },
            { w: "take a shower", cn: "洗淋浴", pos: "v." },
            { w: "usually", cn: "通常地；一般地", pos: "adv." },
            { w: "forty", cn: "四十", pos: "num." },
            { w: "wow", cn: "（表示惊奇或敬佩）哇；呀", pos: "interj." },
            { w: "never", cn: "从不；绝不", pos: "adv." },
            { w: "early", cn: "早（的）", pos: "adv." },
            { w: "fifty", cn: "五十", pos: "num." },
            { w: "job", cn: "工作；职业", pos: "n." },
            { w: "work", cn: "工作", pos: "v." },
            { w: "station", cn: "电（视）台；车站", pos: "n." },
            { w: "radio station", cn: "广播电台", pos: "n." },
            { w: "o'clock", cn: "（表示整点）……点钟", pos: "adv." },
            { w: "night", cn: "晚上；夜晚", pos: "n." },
            { w: "funny", cn: "奇怪的；滑稽好笑的", pos: "adj." }
          ],
          grammar: [
            { name: "what time 引导的特殊疑问句", note: "What time do you ...? 用来询问做某事的具体时间", examples: ["What time do you get up?", "I get up at six o'clock."] },
            { name: "频度副词 usually / never", note: "usually 表通常，never 表从不；放在实义动词前、be 动词后", examples: ["I usually take a shower at seven.", "He never eats breakfast."] },
            { name: "时间表达法", note: "整点用数字 + o'clock；介词 at 用于具体时刻前", examples: ["at six o'clock", "at 6:30"] }
          ]
        },
        {
          id: "7B-U2-B",
          name: "Section B",
          words: [
            { w: "exercise", cn: "锻炼；练习", pos: "v." },
            { w: "on weekends", cn: "（在）周末", pos: "adv." },
            { w: "best", cn: "最好的；最好地；最", pos: "adj." },
            { w: "group", cn: "组；群", pos: "n." },
            { w: "half", cn: "一半；半数", pos: "n." },
            { w: "past", cn: "晚于；过（时间）；过去的", pos: "prep." },
            { w: "quarter", cn: "一刻钟；四分之一", pos: "n." },
            { w: "homework", cn: "家庭作业", pos: "n." },
            { w: "do (one's) homework", cn: "做作业", pos: "v." },
            { w: "run", cn: "跑；奔", pos: "v." },
            { w: "clean", cn: "打扫；弄干净；干净的", pos: "v." },
            { w: "walk", cn: "行走；步行", pos: "v." },
            { w: "take a walk", cn: "散步；走一走", pos: "v." },
            { w: "quickly", cn: "很快地", pos: "adv." },
            { w: "either", cn: "或者；也（用在否定词组后）", pos: "adv." },
            { w: "either...or...", cn: "要么……要么……；或者……或者……", pos: "conj." },
            { w: "lot", cn: "大量；许多", pos: "pron." },
            { w: "lots of", cn: "大量；许多", pos: "pron." },
            { w: "sometimes", cn: "有时", pos: "adv." },
            { w: "taste", cn: "有……的味道；品尝；味道；滋味", pos: "v." },
            { w: "life", cn: "生活；生命", pos: "n." }
          ],
          grammar: [
            { name: "half / quarter 表示时间", note: "half past six 六点半；a quarter to seven 六点四十五", examples: ["It's half past six.", "It's a quarter past seven."] },
            { name: "either ... or ... 结构", note: "连接两个并列成分，表示“要么……要么……”", examples: ["I either watch TV or play sports.", "You can either walk or take a bus."] },
            { name: "lots of 与频度副词 sometimes", note: "lots of 修饰可数或不可数名词；sometimes 表示有时", examples: ["I have lots of homework.", "Sometimes I take a walk."] }
          ]
        }
      ]
    },
    {
      id: "7B-U3",
      name: "Unit 3 How do you get to school?",
      sections: [
        {
          id: "7B-U3-A",
          name: "Section A",
          words: [
            { w: "train", cn: "火车", pos: "n." },
            { w: "bus", cn: "公共汽车；公交车", pos: "n." },
            { w: "subway", cn: "地铁", pos: "n." },
            { w: "take the subway", cn: "乘地铁", pos: "v." },
            { w: "ride", cn: "骑；旅程", pos: "v." },
            { w: "bike", cn: "自行车", pos: "n." },
            { w: "ride a bike", cn: "骑自行车", pos: "v." },
            { w: "sixty", cn: "六十", pos: "num." },
            { w: "seventy", cn: "七十", pos: "num." },
            { w: "eighty", cn: "八十", pos: "num." },
            { w: "ninety", cn: "九十", pos: "num." },
            { w: "hundred", cn: "一百", pos: "num." },
            { w: "minute", cn: "分钟", pos: "n." },
            { w: "far", cn: "远；远的", pos: "adv." },
            { w: "kilometer", cn: "公里", pos: "n." },
            { w: "new", cn: "新的；刚出现的", pos: "adj." },
            { w: "every", cn: "每一；每个", pos: "adj." },
            { w: "every day", cn: "每天", pos: "adv." },
            { w: "by", cn: "（表示方式）乘（交通工具）", pos: "prep." },
            { w: "by bike", cn: "骑自行车", pos: "adv." },
            { w: "drive", cn: "开车", pos: "v." }
          ],
          grammar: [
            { name: "how 引导的特殊疑问句", note: "How do you get to school? 用来询问出行方式", examples: ["How do you get to school?", "I take the bus."] },
            { name: "by + 交通工具", note: "by bus/by bike/by train 表示乘坐某种交通工具，中间不加冠词", examples: ["I go to school by bike.", "She goes there by train."] },
            { name: "数词 60—100", note: "sixty 到 hundred，注意整十数以 -ty 结尾", examples: ["It takes sixty minutes.", "It's about one hundred kilometers."] }
          ]
        },
        {
          id: "7B-U3-B",
          name: "Section B",
          words: [
            { w: "car", cn: "小汽车；轿车", pos: "n." },
            { w: "live", cn: "居住；生活", pos: "v." },
            { w: "stop", cn: "车站；停止", pos: "n." },
            { w: "think of", cn: "认为；想起", pos: "v." },
            { w: "cross", cn: "横过；越过", pos: "v." },
            { w: "river", cn: "河；江", pos: "n." },
            { w: "many", cn: "许多", pos: "adj." },
            { w: "village", cn: "村庄；村镇", pos: "n." },
            { w: "between", cn: "介于……之间", pos: "prep." },
            { w: "between...and...", cn: "在……和……之间", pos: "prep." },
            { w: "bridge", cn: "桥", pos: "n." },
            { w: "boat", cn: "小船", pos: "n." },
            { w: "ropeway", cn: "索道", pos: "n." },
            { w: "year", cn: "年；岁", pos: "n." },
            { w: "afraid", cn: "害怕；惧怕", pos: "adj." },
            { w: "like", cn: "像", pos: "prep." },
            { w: "leave", cn: "离开", pos: "v." },
            { w: "dream", cn: "梦想；睡梦；做梦", pos: "n." },
            { w: "true", cn: "真的；符合事实的", pos: "adj." },
            { w: "come true", cn: "实现；成为现实", pos: "v." }
          ],
          grammar: [
            { name: "How far / How long 问距离与时间", note: "How far 问多远，How long 问多长时间", examples: ["How far is it from your home to school?", "How long does it take?"] },
            { name: "between ... and ... 结构", note: "表示“在……和……之间”，用于两者之间", examples: ["There is a bridge between the village and the school."] },
            { name: "be afraid 与 come true", note: "be afraid 后接 of 或 to do；come true 表示梦想实现", examples: ["I'm afraid of the river.", "My dream comes true."] }
          ]
        }
      ]
    },
    {
      id: "7B-U4",
      name: "Unit 4 Don't eat in class.",
      sections: [
        {
          id: "7B-U4-A",
          name: "Section A",
          words: [
            { w: "rule", cn: "规则；规章", pos: "n." },
            { w: "arrive", cn: "到达", pos: "v." },
            { w: "(be) on time", cn: "准时", pos: "adv." },
            { w: "hallway", cn: "走廊；过道", pos: "n." },
            { w: "hall", cn: "大厅；礼堂", pos: "n." },
            { w: "dining hall", cn: "餐厅", pos: "n." },
            { w: "listen", cn: "听；倾听", pos: "v." },
            { w: "listen to...", cn: "听……", pos: "v." },
            { w: "fight", cn: "打架；战斗", pos: "v." },
            { w: "sorry", cn: "抱歉的；难过的；惋惜的", pos: "adj." },
            { w: "outside", cn: "在外面；外面的", pos: "adv." },
            { w: "wear", cn: "穿；戴", pos: "v." },
            { w: "important", cn: "重要的", pos: "adj." },
            { w: "bring", cn: "带来；取来", pos: "v." },
            { w: "uniform", cn: "校服；制服", pos: "n." },
            { w: "quiet", cn: "安静的", pos: "adj." },
            { w: "out", cn: "外出", pos: "adv." },
            { w: "go out", cn: "外出（娱乐）", pos: "v." },
            { w: "practice", cn: "练习", pos: "v." },
            { w: "dish", cn: "碟；盘", pos: "n." }
          ],
          grammar: [
            { name: "否定祈使句 Don't + 动词原形", note: "表示命令或禁止，省略主语 you", examples: ["Don't eat in class.", "Don't run in the hallways."] },
            { name: "情态动词 must", note: "must 后接动词原形，表示“必须”", examples: ["We must be on time.", "You must wear a uniform."] },
            { name: "listen to ... 结构", note: "listen 是不及物动词，接宾语时要加 to", examples: ["Listen to me, please.", "Don't listen to music in class."] }
          ]
        },
        {
          id: "7B-U4-B",
          name: "Section B",
          words: [
            { w: "do the dishes", cn: "清洗餐具", pos: "v." },
            { w: "before", cn: "在……以前；以前", pos: "prep." },
            { w: "make (one's) bed", cn: "铺床", pos: "v." },
            { w: "dirty", cn: "脏的", pos: "adj." },
            { w: "kitchen", cn: "厨房", pos: "n." },
            { w: "more", cn: "更多的", pos: "adj." },
            { w: "noisy", cn: "吵闹的", pos: "adj." },
            { w: "relax", cn: "放松；休息", pos: "v." },
            { w: "read", cn: "读；阅读", pos: "v." },
            { w: "terrible", cn: "非常讨厌的；可怕的", pos: "adj." },
            { w: "feel", cn: "感受；觉得", pos: "v." },
            { w: "strict", cn: "严格的；严厉的", pos: "adj." },
            { w: "be strict (with sb)", cn: "（对某人）要求严格", pos: "adj." },
            { w: "remember", cn: "记住；记起", pos: "v." },
            { w: "follow", cn: "遵循；跟随", pos: "v." },
            { w: "follow the rules", cn: "遵守规则", pos: "v." },
            { w: "luck", cn: "幸运；运气", pos: "n." },
            { w: "keep", cn: "保持；保留", pos: "v." },
            { w: "hair", cn: "头发；毛发", pos: "n." },
            { w: "learn", cn: "学习；学会", pos: "v." }
          ],
          grammar: [
            { name: "祈使句表规则与命令", note: "肯定式以动词原形开头，否定式用 Don't 开头", examples: ["Keep quiet in the library.", "Don't leave dirty dishes."] },
            { name: "be strict with sb.", note: "strict 常与介词 with 连用，表示对某人严格", examples: ["My teachers are strict with us.", "Don't be strict with the child."] },
            { name: "感官系动词 feel", note: "feel 后接形容词作表语，表示“感觉……”", examples: ["I feel terrible.", "The rules make me feel happy."] }
          ]
        }
      ]
    },
    {
      id: "7B-U5",
      name: "Unit 5 Why do you like pandas?",
      sections: [
        {
          id: "7B-U5-A",
          name: "Section A",
          words: [
            { w: "panda", cn: "熊猫", pos: "n." },
            { w: "zoo", cn: "动物园", pos: "n." },
            { w: "tiger", cn: "老虎", pos: "n." },
            { w: "elephant", cn: "大象", pos: "n." },
            { w: "koala", cn: "树袋熊", pos: "n." },
            { w: "lion", cn: "狮子", pos: "n." },
            { w: "giraffe", cn: "长颈鹿", pos: "n." },
            { w: "animal", cn: "动物", pos: "n." },
            { w: "cute", cn: "可爱的；机灵的", pos: "adj." },
            { w: "lazy", cn: "懒散的；懒惰的", pos: "adj." },
            { w: "smart", cn: "聪明的", pos: "adj." },
            { w: "beautiful", cn: "美丽的；美好的", pos: "adj." },
            { w: "scary", cn: "吓人的；恐怖的", pos: "adj." },
            { w: "kind", cn: "种类", pos: "n." },
            { w: "kind of", cn: "稍微；有点儿", pos: "adv." },
            { w: "Australia", cn: "澳大利亚", pos: "n." },
            { w: "south", cn: "南方的；南；南方", pos: "adj." },
            { w: "Africa", cn: "非洲", pos: "n." },
            { w: "South Africa", cn: "南非", pos: "n." },
            { w: "pet", cn: "宠物", pos: "n." },
            { w: "leg", cn: "腿", pos: "n." }
          ],
          grammar: [
            { name: "why 引导的特殊疑问句与 because", note: "Why do you like ...? 用 Because ... 回答原因", examples: ["Why do you like pandas?", "Because they're very cute."] },
            { name: "形容词作表语和定语", note: "cute/lazy/smart 等可放在 be 后作表语，也可修饰名词", examples: ["Pandas are cute.", "It's a smart animal."] },
            { name: "kind of 表示程度", note: "kind of 相当于 a little，修饰形容词，意为“有点儿”", examples: ["The lion is kind of scary.", "It's kind of lazy."] }
          ]
        },
        {
          id: "7B-U5-B",
          name: "Section B",
          words: [
            { w: "cat", cn: "猫", pos: "n." },
            { w: "sleep", cn: "睡觉", pos: "v." },
            { w: "friendly", cn: "友好的", pos: "adj." },
            { w: "shy", cn: "羞怯的；腼腆的", pos: "adj." },
            { w: "save", cn: "救；救助", pos: "v." },
            { w: "symbol", cn: "象征", pos: "n." },
            { w: "flag", cn: "旗；旗帜", pos: "n." },
            { w: "forget", cn: "忘记；遗忘", pos: "v." },
            { w: "get lost", cn: "迷路", pos: "v." },
            { w: "place", cn: "地点；位置", pos: "n." },
            { w: "water", cn: "水", pos: "n." },
            { w: "danger", cn: "危险", pos: "n." },
            { w: "be in (great) danger", cn: "处于（极大）危险之中", pos: "v." },
            { w: "cut", cn: "砍；切", pos: "v." },
            { w: "down", cn: "（坐、躺、倒）下；向下；沿着", pos: "adv." },
            { w: "cut down", cn: "砍倒", pos: "v." },
            { w: "tree", cn: "树", pos: "n." },
            { w: "kill", cn: "杀死；弄死", pos: "v." },
            { w: "ivory", cn: "象牙", pos: "n." },
            { w: "over", cn: "超过；多于；在……上方", pos: "prep." },
            { w: "(be) made of", cn: "由……制成的", pos: "v." }
          ],
          grammar: [
            { name: "be in (great) danger", note: "in danger 表示“处于危险中”，inverse 为 out of danger", examples: ["Elephants are in great danger.", "We must save the animals."] },
            { name: "be made of 被动结构", note: "be made of 表示“由……制成”，能看出原材料", examples: ["The desk is made of wood.", "The ivory is made of tusks."] },
            { name: "动词短语 cut down / get lost", note: "由动词 + 副词/介词构成，宾语为代词时要放中间", examples: ["Don't cut down too many trees.", "The boy gets lost."] }
          ]
        }
      ]
    },
    {
      id: "7B-U6",
      name: "Unit 6 I'm watching TV.",
      sections: [
        {
          id: "7B-U6-A",
          name: "Section A",
          words: [
            { w: "newspaper", cn: "报纸", pos: "n." },
            { w: "read a newspaper", cn: "看报纸", pos: "v." },
            { w: "use", cn: "使用；运用", pos: "v." },
            { w: "soup", cn: "汤", pos: "n." },
            { w: "make soup", cn: "做汤", pos: "v." },
            { w: "wash", cn: "洗", pos: "v." },
            { w: "movie", cn: "电影", pos: "n." },
            { w: "go to movies", cn: "看电影", pos: "v." },
            { w: "just", cn: "只是；恰好", pos: "adv." },
            { w: "eat out", cn: "出去吃饭", pos: "v." },
            { w: "house", cn: "房子", pos: "n." },
            { w: "drink", cn: "喝；饮料", pos: "v." },
            { w: "tea", cn: "茶；茶叶", pos: "n." },
            { w: "drink tea", cn: "喝茶", pos: "v." },
            { w: "tomorrow", cn: "在明天；明天；未来", pos: "adv." },
            { w: "pool", cn: "游泳池；水池", pos: "n." },
            { w: "shop", cn: "购物；商店", pos: "v." },
            { w: "supermarket", cn: "超市", pos: "n." }
          ],
          grammar: [
            { name: "现在进行时 be + 动词-ing", note: "表示此刻正在发生的动作，be 随主语变化", examples: ["I am watching TV.", "She is reading a newspaper."] },
            { name: "What are you doing?", note: "用现在进行时询问对方正在做什么", examples: ["What are you doing?", "I'm making soup."] },
            { name: "动词-ing 的构成", note: "一般加 -ing；以不发音 e 结尾去 e 加 -ing；重读闭音节双写末字母", examples: ["make → making", "run → running"] }
          ]
        },
        {
          id: "7B-U6-B",
          name: "Section B",
          words: [
            { w: "man", cn: "男人；人", pos: "n." },
            { w: "race", cn: "竞赛", pos: "n." },
            { w: "host", cn: "主人；东道主", pos: "n." },
            { w: "study", cn: "学习；研究", pos: "v." },
            { w: "state", cn: "洲", pos: "n." },
            { w: "the United States", cn: "美国；美利坚合众国", pos: "n." },
            { w: "American", cn: "美国的；美洲的；美国人；美洲人", pos: "adj." },
            { w: "dragon", cn: "龙", pos: "n." },
            { w: "Dragon Boat Festival", cn: "端午节", pos: "n." },
            { w: "any", cn: "任何的；任一的；任何；任一", pos: "adj." },
            { w: "other", cn: "另外的；其他的；另外的人（或物）", pos: "adj." },
            { w: "young", cn: "幼小的；年轻的", pos: "adj." },
            { w: "children", cn: "儿童", pos: "n." },
            { w: "miss", cn: "怀念；思念", pos: "v." },
            { w: "wish", cn: "希望", pos: "v." },
            { w: "delicious", cn: "可口的；美味的", pos: "adj." },
            { w: "still", cn: "还；仍然", pos: "adv." },
            { w: "living room", cn: "客厅", pos: "n." }
          ],
          grammar: [
            { name: "现在进行时的一般疑问句", note: "把 be 动词提前，肯定回答 Yes, I am. 否定回答 No, I'm not.", examples: ["Are you doing your homework?", "Yes, I am. / No, I'm not."] },
            { name: "any 的用法", note: "any 常用于否定句和疑问句，肯定句中用 some", examples: ["Are there any students in the room?", "I don't have any money."] },
            { name: "其他频度副词 still", note: "still 表示“仍然、还”，放在 be 动词后或实义动词前", examples: ["The baby is still sleeping.", "He still lives there."] }
          ]
        }
      ]
    },
    {
      id: "7B-U7",
      name: "Unit 7 It's raining!",
      sections: [
        {
          id: "7B-U7-A",
          name: "Section A",
          words: [
            { w: "rain", cn: "下雨；雨水", pos: "v." },
            { w: "windy", cn: "多风的", pos: "adj." },
            { w: "cloudy", cn: "多云的", pos: "adj." },
            { w: "sunny", cn: "晴朗的", pos: "adj." },
            { w: "snow", cn: "下雪；雪", pos: "v." },
            { w: "weather", cn: "天气", pos: "n." },
            { w: "cook", cn: "做饭", pos: "v." },
            { w: "bad", cn: "坏的；糟的", pos: "adj." },
            { w: "park", cn: "公园", pos: "n." },
            { w: "message", cn: "信息；消息", pos: "n." },
            { w: "take a message", cn: "捎个口信；传话", pos: "v." },
            { w: "him", cn: "他（he 的宾格）", pos: "pron." },
            { w: "could", cn: "能；可以", pos: "v." },
            { w: "back", cn: "回来；回原处", pos: "adv." },
            { w: "call(sb)back", cn: "回电话", pos: "v." },
            { w: "problem", cn: "困难；难题", pos: "n." },
            { w: "again", cn: "再一次；又一次", pos: "adv." },
            { w: "dry", cn: "干燥的", pos: "adj." },
            { w: "cold", cn: "寒冷的；冷的", pos: "adj." },
            { w: "hot", cn: "热的", pos: "adj." }
          ],
          grammar: [
            { name: "How's the weather? 询问天气", note: "相当于 What's the weather like? 回答用 It's + 天气形容词", examples: ["How's the weather?", "It's sunny."] },
            { name: "描述天气的形容词", note: "windy/cloudy/sunny/rainy 等由名词加 -y 构成", examples: ["It's windy today.", "It's raining hard."] },
            { name: "情态动词 could", note: "could 表示“能、可以”，语气比 can 委婉", examples: ["Could you take a message for him?", "Could you call him back?"] }
          ]
        },
        {
          id: "7B-U7-B",
          name: "Section B",
          words: [
            { w: "warm", cn: "温暖的", pos: "adj." },
            { w: "visit", cn: "拜访；参观", pos: "v." },
            { w: "Canada", cn: "加拿大", pos: "n." },
            { w: "summer", cn: "夏天；夏季", pos: "n." },
            { w: "sit", cn: "坐", pos: "v." },
            { w: "juice", cn: "果汁；饮料", pos: "n." },
            { w: "soon", cn: "不久；很快", pos: "adv." },
            { w: "vacation", cn: "假期", pos: "n." },
            { w: "on(a)vacation", cn: "度假", pos: "adv." },
            { w: "hard", cn: "努力地；困难的", pos: "adv." },
            { w: "Europe", cn: "欧洲", pos: "n." },
            { w: "mountain", cn: "高山", pos: "n." },
            { w: "country", cn: "国；国家", pos: "n." },
            { w: "skate", cn: "滑冰", pos: "v." },
            { w: "snowy", cn: "下雪的", pos: "adj." },
            { w: "winter", cn: "冬天；冬季", pos: "n." },
            { w: "Russian", cn: "俄罗斯的；俄罗斯人；俄语", pos: "adj." },
            { w: "snowman", cn: "雪人", pos: "n." },
            { w: "rainy", cn: "阴雨的；多雨的", pos: "adj." }
          ],
          grammar: [
            { name: "形容词作表语描述天气", note: "warm/hot/cool/cold 等直接跟在 be 动词后", examples: ["It's warm in spring.", "The weather is snowy."] },
            { name: "现在进行时与天气表达连用", note: "It's raining. / It's snowing. 用 it 作形式主语指天气", examples: ["It's raining outside.", "They are skating in the park."] },
            { name: "have a good time 结构", note: "on (a) vacation 表示度假，常与 have fun 搭配", examples: ["We are on vacation in Europe.", "We are having a good time."] }
          ]
        }
      ]
    },
    {
      id: "7B-U8",
      name: "Unit 8 Is there a post office near here?",
      sections: [
        {
          id: "7B-U8-A",
          name: "Section A",
          words: [
            { w: "post", cn: "邮政", pos: "n." },
            { w: "office", cn: "办公室", pos: "n." },
            { w: "post office", cn: "邮局", pos: "n." },
            { w: "police", cn: "警察", pos: "n." },
            { w: "police station", cn: "警察局", pos: "n." },
            { w: "hotel", cn: "旅店；酒店", pos: "n." },
            { w: "restaurant", cn: "餐馆", pos: "n." },
            { w: "bank", cn: "银行", pos: "n." },
            { w: "hospital", cn: "医院", pos: "n." },
            { w: "street", cn: "大街", pos: "n." },
            { w: "pay", cn: "付费", pos: "v." },
            { w: "pay phone", cn: "付费电话", pos: "n." },
            { w: "near", cn: "在……附近", pos: "prep." },
            { w: "across", cn: "过；穿过", pos: "adv." },
            { w: "across from", cn: "在……对面", pos: "prep." },
            { w: "front", cn: "前面", pos: "n." },
            { w: "in front of", cn: "在……前面", pos: "prep." },
            { w: "behind", cn: "在……后面", pos: "prep." },
            { w: "town", cn: "镇；市镇", pos: "n." },
            { w: "around", cn: "到处；大约", pos: "adv." },
            { w: "north", cn: "北；北方；北方的", pos: "n." }
          ],
          grammar: [
            { name: "There be 句型", note: "There is + 单数/不可数；There are + 复数，表示“某地有某物”", examples: ["There is a bank near here.", "There are two restaurants on the street."] },
            { name: "方位介词 near / across from / behind", note: "near 在附近，across from 在对面，behind 在后面", examples: ["The hotel is across from the bank.", "The park is behind the school."] },
            { name: "in front of 与 before 的区别", note: "in front of 指空间“在……前面”，before 多指时间", examples: ["There is a tree in front of the house.", "Come before six o'clock."] }
          ]
        },
        {
          id: "7B-U8-B",
          name: "Section B",
          words: [
            { w: "along", cn: "沿着", pos: "prep." },
            { w: "go along", cn: "沿着（这条街）走", pos: "v." },
            { w: "turn", cn: "转向；翻", pos: "v." },
            { w: "right", cn: "向右边；右边", pos: "adv." },
            { w: "left", cn: "向左边；左边", pos: "adv." },
            { w: "turn right/left", cn: "向右、左转", pos: "v." },
            { w: "crossing", cn: "十字路口", pos: "n." },
            { w: "neighborhood", cn: "街区；街坊", pos: "n." },
            { w: "spend", cn: "花（时间、钱等）", pos: "v." },
            { w: "spend time", cn: "花时间", pos: "v." },
            { w: "climb", cn: "爬", pos: "v." },
            { w: "road", cn: "路", pos: "n." },
            { w: "often", cn: "时常；常常", pos: "adv." },
            { w: "air", cn: "空气", pos: "n." },
            { w: "sunshine", cn: "阳光", pos: "n." },
            { w: "free", cn: "免费的", pos: "adj." },
            { w: "enjoy", cn: "享受；喜爱", pos: "v." },
            { w: "enjoy reading", cn: "喜欢阅读", pos: "v." },
            { w: "easily", cn: "容易地", pos: "adv." },
            { w: "money", cn: "钱", pos: "n." }
          ],
          grammar: [
            { name: "祈使句指路", note: "Go along ... / Turn right / Turn left 用动词原形开头", examples: ["Go along this street.", "Turn right at the crossing."] },
            { name: "There be 句型的一般疑问句", note: "把 be 动词提前，Is there ...? / Are there ...?", examples: ["Is there a post office near here?", "Yes, there is. / No, there isn't."] },
            { name: "spend time (in) doing sth.", note: "spend 表示花费时间，后接动词 -ing 形式", examples: ["I spend time reading books.", "He spends an hour climbing the mountain."] }
          ]
        }
      ]
    },
    {
      id: "7B-U9",
      name: "Unit 9 What does he look like?",
      sections: [
        {
          id: "7B-U9-A",
          name: "Section A",
          words: [
            { w: "curly", cn: "卷曲的", pos: "adj." },
            { w: "straight", cn: "直的", pos: "adj." },
            { w: "tall", cn: "高的", pos: "adj." },
            { w: "medium", cn: "中等的", pos: "adj." },
            { w: "height", cn: "身高；高度", pos: "n." },
            { w: "of medium height", cn: "中等身高", pos: "adj." },
            { w: "thin", cn: "瘦的", pos: "adj." },
            { w: "heavy", cn: "重的", pos: "adj." },
            { w: "build", cn: "身材", pos: "n." },
            { w: "of medium build", cn: "中等身材", pos: "adj." },
            { w: "tonight", cn: "今夜", pos: "adv." },
            { w: "little", cn: "小的", pos: "adj." },
            { w: "a little", cn: "一点；少量", pos: "adj." },
            { w: "cinema", cn: "电影院", pos: "n." },
            { w: "glasses", cn: "眼镜", pos: "n." },
            { w: "later", cn: "以后", pos: "adv." },
            { w: "handsome", cn: "英俊的", pos: "adj." },
            { w: "actor", cn: "演员", pos: "n." },
            { w: "actress", cn: "女演员", pos: "n." },
            { w: "person", cn: "人", pos: "n." }
          ],
          grammar: [
            { name: "What does ... look like?", note: "用来询问人的外貌，回答用描述性形容词", examples: ["What does he look like?", "He is tall and thin."] },
            { name: "of medium height / build", note: "of + 名词 构成形容词短语，描述身高和身材", examples: ["She is of medium height.", "He is of medium build."] },
            { name: "选择疑问句", note: "Is he tall or short? 用 or 连接供选择的部分", examples: ["Is he tall or short?", "Does she have long or short hair?"] }
          ]
        },
        {
          id: "7B-U9-B",
          name: "Section B",
          words: [
            { w: "nose", cn: "鼻子", pos: "n." },
            { w: "blonde", cn: "金黄色的", pos: "adj." },
            { w: "mouth", cn: "嘴", pos: "n." },
            { w: "round", cn: "圆形的", pos: "adj." },
            { w: "face", cn: "脸", pos: "n." },
            { w: "eye", cn: "眼睛", pos: "n." },
            { w: "singer", cn: "歌手", pos: "n." },
            { w: "artist", cn: "艺术家", pos: "n." },
            { w: "crime", cn: "犯罪活动", pos: "n." },
            { w: "criminal", cn: "罪犯", pos: "n." },
            { w: "put", cn: "放", pos: "v." },
            { w: "each", cn: "每个；各自", pos: "adj." },
            { w: "way", cn: "方式；路线", pos: "n." },
            { w: "describe", cn: "描述", pos: "v." },
            { w: "differently", cn: "不同地", pos: "adv." },
            { w: "another", cn: "另一；又一", pos: "adj." },
            { w: "end", cn: "结尾；尽头", pos: "n." },
            { w: "in the end", cn: "最后", pos: "adv." },
            { w: "real", cn: "真正的；真实的", pos: "adj." },
            { w: "jeans", cn: "牛仔裤", pos: "n." }
          ],
          grammar: [
            { name: "with 短语作定语", note: "with + 名词短语 表示“带有/具有……”，修饰前面名词", examples: ["The girl with long hair is my sister.", "He is a man with glasses."] },
            { name: "a little + 形容词", note: "a little 表示“有点儿”，修饰形容词或副词", examples: ["She is a little heavy.", "It's a little difficult."] },
            { name: "描述外貌的顺序", note: "通常先说身高体型，再说头发、五官，最后说衣着", examples: ["He is tall with short hair.", "She has a round face and big eyes."] }
          ]
        }
      ]
    },
    {
      id: "7B-U10",
      name: "Unit 10 I'd like some noodles.",
      sections: [
        {
          id: "7B-U10-A",
          name: "Section A",
          words: [
            { w: "noodle", cn: "面条", pos: "n." },
            { w: "mutton", cn: "羊肉", pos: "n." },
            { w: "beef", cn: "牛肉", pos: "n." },
            { w: "cabbage", cn: "卷心菜；洋白菜", pos: "n." },
            { w: "potato", cn: "土豆；马铃薯", pos: "n." },
            { w: "special", cn: "特色菜；特价品；特别的；特殊的", pos: "n." },
            { w: "would", cn: "（表示意愿）愿意", pos: "v." },
            { w: "would like", cn: "愿意；喜欢", pos: "v." },
            { w: "yet", cn: "（常用于否定句或疑问句）还；仍然", pos: "adv." },
            { w: "large", cn: "大号的；大的", pos: "adj." },
            { w: "order", cn: "点菜；命令", pos: "n." },
            { w: "take one's order", cn: "点菜", pos: "v." },
            { w: "size", cn: "大小；尺码", pos: "n." },
            { w: "bowl", cn: "碗", pos: "n." },
            { w: "one(large)bowl of", cn: "一（大）碗", pos: "n." },
            { w: "tofu", cn: "豆腐", pos: "n." },
            { w: "meat", cn: "（可食用的）肉", pos: "n." },
            { w: "dumpling", cn: "饺子", pos: "n." },
            { w: "porridge", cn: "粥；面糊", pos: "n." },
            { w: "onion", cn: "洋葱", pos: "n." },
            { w: "fish", cn: "鱼；鱼肉", pos: "n." }
          ],
          grammar: [
            { name: "would like 的用法", note: "would like = want，后接名词或 to do，缩写为 'd like", examples: ["I'd like some noodles.", "I'd like to order food."] },
            { name: "可数名词与不可数名词", note: "noodle/dumpling 可数，beef/mutton 不可数；询问数量用 How many/much", examples: ["a bowl of noodles", "some beef"] },
            { name: "点餐用语 take one's order", note: "服务员询问顾客点什么，常用 May I take your order?", examples: ["May I take your order?", "I'd like a large bowl of noodles."] }
          ]
        },
        {
          id: "7B-U10-B",
          name: "Section B",
          words: [
            { w: "pancake", cn: "烙饼；薄饼", pos: "n." },
            { w: "world", cn: "世界", pos: "n." },
            { w: "around the world", cn: "世界各地", pos: "adv." },
            { w: "different", cn: "不同的", pos: "adj." },
            { w: "cake", cn: "蛋糕", pos: "n." },
            { w: "candle", cn: "蜡烛", pos: "n." },
            { w: "age", cn: "年龄", pos: "n." },
            { w: "make a wish", cn: "许愿", pos: "v." },
            { w: "blow", cn: "吹", pos: "v." },
            { w: "blow out", cn: "吹灭", pos: "v." },
            { w: "if", cn: "如果", pos: "conj." },
            { w: "will", cn: "会；将", pos: "v." },
            { w: "the UK", cn: "英国", pos: "n." },
            { w: "candy", cn: "糖果", pos: "n." },
            { w: "lucky", cn: "幸运的", pos: "adj." },
            { w: "popular", cn: "受欢迎的；普遍的", pos: "adj." },
            { w: "get popular", cn: "受欢迎；流行", pos: "adj." },
            { w: "cut up", cn: "切碎", pos: "v." },
            { w: "idea", cn: "想法；主意", pos: "n." },
            { w: "bring good luck to...", cn: "给……带来好运", pos: "v." }
          ],
          grammar: [
            { name: "Would you like ...? 一般疑问句", note: "肯定回答 Yes, please. 否定回答 No, thanks.", examples: ["Would you like some tea?", "Yes, please. / No, thanks."] },
            { name: "if 引导的条件状语从句", note: "主句用一般将来时，从句用一般现在时", examples: ["If he blows out the candles, his wish will come true.", "If you eat noodles, you will be lucky."] },
            { name: "some 用于表示建议的疑问句", note: "Would you like some ...? 中用 some 而不用 any，表示委婉建议", examples: ["Would you like some dessert?", "Would you like some help?"] }
          ]
        }
      ]
    },
    {
      id: "7B-U11",
      name: "Unit 11 How was your school trip?",
      sections: [
        {
          id: "7B-U11-A",
          name: "Section A",
          words: [
            { w: "milk", cn: "挤奶", pos: "v." },
            { w: "cow", cn: "奶牛", pos: "n." },
            { w: "milk a cow", cn: "给奶牛挤奶", pos: "v." },
            { w: "horse", cn: "马", pos: "n." },
            { w: "ride a horse", cn: "骑马", pos: "v." },
            { w: "feed", cn: "喂养；饲养", pos: "v." },
            { w: "feed chickens", cn: "喂鸡", pos: "v." },
            { w: "farmer", cn: "农民；农场主", pos: "n." },
            { w: "quite", cn: "相当；完全", pos: "adv." },
            { w: "quite a lot(of...)", cn: "许多", pos: "adv." },
            { w: "anything", cn: "（常用于否定句或疑问句）任何东西；任何事物", pos: "pron." },
            { w: "grow", cn: "种植；生长；发育", pos: "v." },
            { w: "farm", cn: "农场；务农；种田", pos: "n." },
            { w: "pick", cn: "采；摘", pos: "v." },
            { w: "excellent", cn: "极好的；优秀的", pos: "adj." },
            { w: "countryside", cn: "乡村；农村", pos: "n." },
            { w: "in the countryside", cn: "在乡下；在农村", pos: "adv." },
            { w: "yesterday", cn: "昨天", pos: "n." },
            { w: "flower", cn: "花", pos: "n." },
            { w: "worry", cn: "担心；担忧", pos: "v." },
            { w: "luckily", cn: "幸运地；好运地", pos: "adv." }
          ],
          grammar: [
            { name: "一般过去时 be 动词 was / were", note: "am/is 的过去式是 was，are 的过去式是 were", examples: ["I was at home yesterday.", "They were on the farm."] },
            { name: "How was ...? 询问过去情况", note: "How was your school trip? 用来询问过去的经历或状况", examples: ["How was your trip?", "It was excellent."] },
            { name: "规则动词过去式", note: "一般在词尾加 -ed；以 e 结尾加 -d；辅音+y 结尾变 y 为 i 加 -ed", examples: ["pick → picked", "study → studied"] }
          ]
        },
        {
          id: "7B-U11-B",
          name: "Section B",
          words: [
            { w: "sun", cn: "太阳", pos: "n." },
            { w: "museum", cn: "博物馆", pos: "n." },
            { w: "fire", cn: "火灾", pos: "n." },
            { w: "fire station", cn: "消防站", pos: "n." },
            { w: "painting", cn: "油画；绘画", pos: "n." },
            { w: "exciting", cn: "使人兴奋的；令人激动的", pos: "adj." },
            { w: "lovely", cn: "可爱的", pos: "adj." },
            { w: "expensive", cn: "昂贵的", pos: "adj." },
            { w: "cheap", cn: "廉价的；便宜的", pos: "adj." },
            { w: "slow", cn: "缓慢的；迟缓的", pos: "adj." },
            { w: "fast", cn: "快地（的）", pos: "adv." },
            { w: "robot", cn: "机器人", pos: "n." },
            { w: "guide", cn: "导游；向导", pos: "n." },
            { w: "gift", cn: "礼物；赠品", pos: "n." },
            { w: "all in all", cn: "总的说来", pos: "adv." },
            { w: "everything", cn: "一切；所有事物", pos: "pron." },
            { w: "interested", cn: "感兴趣的", pos: "adj." },
            { w: "be interested in", cn: "对……感兴趣", pos: "adj." },
            { w: "dark", cn: "黑暗的；昏暗的", pos: "adj." },
            { w: "hear", cn: "听到；听见", pos: "v." }
          ],
          grammar: [
            { name: "一般过去时实义动词过去式", note: "不规则动词需单独记忆：go-went, see-saw, buy-bought", examples: ["I visited a museum.", "We saw many paintings."] },
            { name: "Did you ...? 一般疑问句", note: "助动词 Did 提前，后面动词用原形", examples: ["Did you go to the zoo?", "Yes, I did. / No, I didn't."] },
            { name: "be interested in 结构", note: "interested 修饰人，interesting 修饰物；in 后接名词或动名词", examples: ["I am interested in robots.", "The trip was very interesting."] }
          ]
        }
      ]
    },
    {
      id: "7B-U12",
      name: "Unit 12 What did you do last weekend?",
      sections: [
        {
          id: "7B-U12-A",
          name: "Section A",
          words: [
            { w: "camp", cn: "扎营；搭帐篷", pos: "v." },
            { w: "lake", cn: "湖；湖泊", pos: "n." },
            { w: "beach", cn: "海滩；沙滩", pos: "n." },
            { w: "badminton", cn: "羽毛球运动", pos: "n." },
            { w: "sheep", cn: "羊；绵羊", pos: "n." },
            { w: "as", cn: "作为；当做", pos: "adv." },
            { w: "natural", cn: "自然的", pos: "adj." },
            { w: "butterfly", cn: "蝴蝶", pos: "n." },
            { w: "tired", cn: "疲倦的", pos: "adj." },
            { w: "stay", cn: "停留", pos: "v." },
            { w: "stay up late", cn: "熬夜；睡得很晚", pos: "v." },
            { w: "away", cn: "离开", pos: "adv." },
            { w: "run away", cn: "跑开", pos: "v." },
            { w: "mouse", cn: "老鼠", pos: "n." },
            { w: "baby", cn: "幼小的", pos: "n." },
            { w: "shout", cn: "呼叫；喊叫", pos: "v." },
            { w: "shout at...", cn: "冲……大声叫嚷", pos: "v." },
            { w: "woof", cn: "（狗叫声）汪汪", pos: "interj." },
            { w: "language", cn: "语言", pos: "n." },
            { w: "fly", cn: "飞", pos: "v." },
            { w: "kite", cn: "风筝", pos: "n." }
          ],
          grammar: [
            { name: "What did you do ...? 特殊疑问句", note: "did 后动词用原形，用来询问过去做了什么", examples: ["What did you do last weekend?", "I played badminton."] },
            { name: "不规则动词过去式", note: "go-went, do-did, have-had, see-saw, fly-flew 等需单独记忆", examples: ["I went to the beach.", "We flew kites."] },
            { name: "时间状语 last weekend", note: "last + 时间名词表示“上个……”，是一般过去时的标志", examples: ["last night", "last Sunday morning"] }
          ]
        },
        {
          id: "7B-U12-B",
          name: "Section B",
          words: [
            { w: "fly a kite", cn: "放风筝", pos: "v." },
            { w: "high", cn: "高的（地）", pos: "adj." },
            { w: "high school", cn: "中学", pos: "n." },
            { w: "India", cn: "印度", pos: "n." },
            { w: "tent", cn: "帐篷", pos: "n." },
            { w: "put up", cn: "搭起；举起", pos: "v." },
            { w: "moon", cn: "月亮", pos: "n." },
            { w: "surprise", cn: "惊奇；惊讶", pos: "n." },
            { w: "get a surprise", cn: "吃惊", pos: "v." },
            { w: "snake", cn: "蛇", pos: "n." },
            { w: "scared", cn: "惊慌的", pos: "adj." },
            { w: "move", cn: "移动", pos: "v." },
            { w: "shout to...", cn: "对……大声喊叫", pos: "v." },
            { w: "start", cn: "开始；着手", pos: "v." },
            { w: "jump", cn: "跳跃", pos: "v." },
            { w: "up and down", cn: "上上下下", pos: "adv." },
            { w: "wake", cn: "弄醒；醒", pos: "v." },
            { w: "into", cn: "到……里面", pos: "prep." },
            { w: "forest", cn: "森林", pos: "n." },
            { w: "ear", cn: "耳朵", pos: "n." }
          ],
          grammar: [
            { name: "一般过去时的特殊疑问句", note: "疑问词 + did + 主语 + 动词原形", examples: ["Where did you go?", "Who did you meet?"] },
            { name: "动词短语的过去式", note: "短语中的动词变为过去式，其余部分不变", examples: ["put up → put up", "get a surprise → got a surprise"] },
            { name: "介词 into", note: "into 表示“到……里面”，强调动作方向", examples: ["The snake moved into the forest.", "He jumped into the lake."] }
          ]
        }
      ]
    }
  ]
};

