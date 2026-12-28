export interface KidsMatchPair {
  left: string
  right: string
}

export interface KidsDay {
  day: number
  title: string
  lessonTitle: string
  scripture: string
  story: string[]
  think: string
  remember: string
  pray: string
  activityImage: string
  activityPrompts: string[]
  drawPrompt: string
  fillIns: { prompt: string; answer: string }[]
  choice: { heading?: string; question: string; options: string[]; answer: string }
  match?: KidsMatchPair[]
  order?: { prompt: string; items: string[]; answer: string[] }
  reflections: string[]
  memory: { prompt: string; answer: string; reference?: string }
  journal: { key: string; label: string; placeholder: string }[]
}

export const KIDS_EVENT = {
  title: 'God Keeps His Promises',
  authors: 'Pr. Francesco Marquina and Angie Valdez, MPH',
  publisher: 'Adventist Children’s Ministries',
  verse: '“The teaching of the prophets is like a light shining in a dark place.”',
  verseRef: '2 Peter 1:19 (ICB)',
}

export const kidsIntroduction = {
  title: 'God Keeps His Promises',
  paragraphs: [
    'God Keeps His Promises is a devotional resource created to help children discover the wonderful truths found in God’s Word and learn that God is always faithful.',
    'Through ten Bible lessons based on prayer, prophecy, God’s promises, Jesus’ love, and the hope of His soon return, children will discover that God has a plan and that His promises are always true.',
    'Each day’s message is divided into three sections: Lesson, where children learn the biblical message in a simple and meaningful way; Activity, designed for children who cannot read yet, using creative activities to help them explore Bible truths; and My Devotional Adventure, created for children who can read, helping them reflect on the lesson and apply it to their lives.',
    'As children journey through these pages, may they learn to trust God, love His Word, follow Jesus, and remember every day that God keeps His promises!',
  ],
  welcome: [
    'Have you ever had something difficult happen and needed help? Maybe you felt afraid, worried, or unsure what to do. What can we do when those moments come?',
    'Daniel knew the answer: He prayed to God.',
    'Daniel loved God and decided in his heart to always be faithful to Him. Since he was young, Daniel had a special habit: He talked with God every day. Daniel did not pray only when he had a problem. He prayed in the morning, in the afternoon, and in the evening. He thanked God and asked for His help.',
    'One day, some important people became jealous of Daniel and wanted to stop him from praying. They made a rule that Daniel was not allowed to pray to God. But Daniel loved God, and he did not hide his faith. He opened his windows, knelt, and prayed just as he always did.',
    'Daniel knew that God was with him. Prayer helped Daniel be brave and trust God, even when things were difficult.',
    'We can be like Daniel. We can talk to God every day—not only when we need something, but also to thank Him for His love and care.',
  ],
}

export const kidsDays: KidsDay[] = [
  {
    day: 1,
    title: 'Daniel’s Life of Prayer',
    lessonTitle: 'Daniel Talked to God Every Day',
    scripture: '“Daniel always prayed to God three times every day. He continued to pray and give thanks to God, just as he had always done.” Daniel 6:10 (ICB)',
    story: [
      'Have you ever had something difficult happen and needed help? Maybe you felt afraid, worried, or unsure what to do. What can we do when those moments come?',
      'Daniel knew the answer: He prayed to God. Daniel loved God and decided in his heart to always be faithful to Him. Since he was young, Daniel had a special habit: He talked with God every day.',
      'Daniel did not pray only when he had a problem. He prayed in the morning, in the afternoon, and in the evening. He thanked God and asked for His help.',
      'One day, some important people became jealous of Daniel and wanted to stop him from praying. They made a rule that Daniel was not allowed to pray to God. But Daniel loved God, and he did not hide his faith. He opened his windows, knelt, and prayed just as he always did.',
      'Daniel knew that God was with him. Prayer helped Daniel be brave and trust God, even when things were difficult. We can be like Daniel. We can talk to God every day—not only when we need something, but also to thank Him for His love and care.',
    ],
    think: 'When can you talk to God during your day?',
    remember: 'I can pray to God every day!',
    pray: 'Dear God, thank You for loving me. Help me remember to talk to You every day, just like Daniel. Help me trust in You and be brave when things are difficult. Amen.',
    activityImage: '/kids/day-1-activity.jpg',
    activityPrompts: [
      'Who is talking to God? Circle the picture that shows prayer.',
      'Daniel prayed three times every day. Color the pictures that show Daniel’s moments of prayer.',
      'Find the way to God. Help Daniel reach the end of the maze so he can go to his time of prayer.',
    ],
    drawPrompt: 'Draw Daniel praying with his windows open.',
    fillIns: [
      { prompt: 'Daniel prayed to ______ every day.', answer: 'God' },
      { prompt: 'God helped Daniel be ______ when things were difficult.', answer: 'brave' },
      { prompt: 'Daniel thanked God and asked for His ______.', answer: 'help' },
    ],
    choice: {
      question: 'Why did Daniel continue praying even when people wanted to stop him?',
      options: ['He wanted people to see him.', 'He loved God and wanted to be faithful.', 'He wanted a reward.'],
      answer: 'He loved God and wanted to be faithful.',
    },
    order: {
      prompt: 'Put the prayer times in order. Daniel prayed in the morning, in the afternoon, and in the evening.',
      items: ['Evening', 'Morning', 'Afternoon'],
      answer: ['Morning', 'Afternoon', 'Evening'],
    },
    reflections: [],
    memory: { prompt: '“Daniel always prayed to God ______ times every day.”', answer: 'three', reference: 'Daniel 6:10 (ICB)' },
    journal: [
      { key: 'thanks', label: 'Today I want to thank God for:', placeholder: 'Write or ask a grown-up to write...' },
      { key: 'ask', label: 'Today I want to ask God for:', placeholder: 'Write your prayer request...' },
    ],
  },
  {
    day: 2,
    title: 'Waiting on God for Answers',
    lessonTitle: 'I Can Trust God While I Wait',
    scripture: '“I, Daniel, understood from the Scriptures the number of years that the Lord had spoken about through the prophet Jeremiah.” Daniel 9:2 (ICB)',
    story: [
      'Have you ever had to wait for something you really wanted? Maybe you waited for a birthday, a special trip, or a gift. Waiting can be hard because we want things to happen right away, as soon as possible.',
      'Daniel also had to wait. Daniel loved God and trusted His promises, but there were things he did not understand. He wanted to know when God would fulfill His promise to His people.',
      'What did Daniel do while he waited? He studied God’s Word and prayed. Daniel learned that God had not forgotten His people. God knew the right time, and He would do what He promised.',
      'Sometimes we pray and ask God for something, but the answer does not come quickly. We may wonder, “God, are You listening?” But God always hears us. He knows what is best, and He works at the right time.',
      'While we wait, we can pray, read the Bible, and remember that God loves us. Waiting helps us learn to trust Him more. God kept His promise to Daniel, and God keeps His promises to us, too.',
    ],
    think: 'What is something you have had to wait for? How can you trust God while you wait?',
    remember: 'I can trust God while I wait!',
    pray: 'Dear God, thank You for always keeping Your promises. Help me trust in You when I have to wait. Teach me to pray, listen, and believe that You are working for me. Amen.',
    activityImage: '/kids/day-2-activity.jpg',
    activityPrompts: [
      'What helps us wait? Circle the things that help us trust God.',
      'Waiting for God’s promise. Color the pictures that show patience.',
      'My waiting prayer. Draw something you are waiting for. Then pray: “Dear God, help me trust You while I wait.”',
    ],
    drawPrompt: 'Draw something you are waiting for.',
    fillIns: [
      { prompt: 'Daniel studied God’s __________ while he waited.', answer: 'Word' },
      { prompt: 'Daniel also __________ to God.', answer: 'prayed' },
      { prompt: 'God always keeps His __________.', answer: 'promises' },
    ],
    choice: {
      question: 'What did Daniel do while waiting for God’s answer?',
      options: ['He forgot about God.', 'He studied God’s Word and prayed.', 'He stopped trusting God.'],
      answer: 'He studied God’s Word and prayed.',
    },
    match: [
      { left: 'Daniel waited', right: 'Learning God’s Word' },
      { left: 'Prayer', right: 'Talking with God' },
      { left: 'Bible', right: 'God’s Word' },
    ],
    reflections: [
      'What is something that is difficult for you to wait for?',
      'How can you trust God while you wait?',
    ],
    memory: { prompt: '“I can trust ______ while I wait!”', answer: 'God' },
    journal: [
      { key: 'wait', label: 'Something I am waiting for:', placeholder: 'Write what you are waiting for...' },
      { key: 'trust', label: 'How I can trust God while I wait:', placeholder: 'Write your answer...' },
    ],
  },
  {
    day: 3,
    title: 'Daniel’s Prayer',
    lessonTitle: 'I Can Ask God for Forgiveness',
    scripture: '“Lord, listen to my prayer. Lord, forgive us. Lord, hear us and do what we ask.” Daniel 9:19 (ICB)',
    story: [
      'Have you ever made a mistake and felt sorry? Maybe you said something unkind, did something wrong, or forgot to obey. What can you do when that happens? Daniel teaches us something important: we can always talk to God.',
      'Daniel loved God and trusted Him. When Daniel was worried about his people, he did not ignore the problem. He prayed.',
      'First, Daniel praised God because he knew God was great, loving, and faithful. Then Daniel told God that he and his people had made mistakes. He asked God to forgive them and help them.',
      'Daniel knew that God was fair, but he also knew that God was full of mercy and love. He trusted that God listens when His children come to Him with humble hearts.',
      'Daniel’s prayer was not only about asking for something he wanted. Daniel wanted God’s name honored and people to follow God’s ways.',
      'We can pray like Daniel. We can thank God, tell Him when we are sorry, ask Him to forgive us, and ask Him to help us do what is right. God is always ready to listen because He loves us.',
    ],
    think: 'What is something you would like to thank God for today? Is there something you want to ask God to forgive?',
    remember: 'God listens when I pray and ask for forgiveness!',
    pray: 'Dear God, thank You for loving me and for listening to my prayers. Please forgive me when I make mistakes. Help me follow Your ways and honor You every day. Amen.',
    activityImage: '/kids/day-3-activity.jpg',
    activityPrompts: [
      'What can we do when we make a mistake? Circle the correct picture.',
      'Daniel’s prayer has four parts: (1) Thanking God, (2) asking for help, (3) saying “I’m sorry” and (4) asking only for things. Color the pictures that show this process.',
      'My prayer today. Draw your hands in prayer, and pray: “Dear God, thank You for loving me.”',
    ],
    drawPrompt: 'Draw your hands in prayer.',
    fillIns: [
      { prompt: 'Daniel prayed when he felt __________.', answer: 'worried' },
      { prompt: 'Daniel praised God because God is loving and __________.', answer: 'faithful' },
      { prompt: 'Daniel asked God to __________ him.', answer: 'forgive' },
    ],
    choice: {
      heading: 'Why did Daniel pray?',
      question: 'Why did Daniel continue praying even when people wanted to stop him?',
      options: ['He only wanted something for himself.', 'He wanted God to be honored and help His people.', 'He wanted people to praise him.'],
      answer: 'He wanted God to be honored and help His people.',
    },
    order: {
      prompt: 'Put the parts of Daniel’s prayer in order.',
      items: ['Asking God for help', 'Thanking God', 'Making requests to God', 'Asking God for forgiveness'],
      answer: ['Thanking God', 'Asking God for forgiveness', 'Asking God for help', 'Making requests to God'],
    },
    reflections: [],
    memory: { prompt: '“Lord, listen to my prayer. Lord, ______ us.”', answer: 'forgive', reference: 'Daniel 9:19 (ICB)' },
    journal: [
      { key: 'thanks', label: 'Today I want to thank God for:', placeholder: 'Write what you are thankful for...' },
      { key: 'forgive', label: 'I want to ask God to forgive me for:', placeholder: 'Write your prayer...' },
    ],
  },
  {
    day: 4,
    title: 'God’s Amazing Answer',
    lessonTitle: 'God Keeps His Promises',
    scripture: '“Know and understand this: The Chosen One will come at the right time.” Daniel 9:25 (ICB)',
    story: [
      'Have you ever waited for a special day? Maybe for a special gift, a holiday, or a visit from someone you love. When we wait, we may wonder, “When will it happen?”',
      'Daniel had been praying and waiting for God’s answer. God sent the angel Gabriel to help Daniel understand His plan.',
      'God showed Daniel something amazing. He had a special promise! One day, the Messiah would come. The Messiah was Jesus!',
      'Many years later, Jesus came exactly when God had planned. Jesus came to show God’s love and to bring salvation to the world.',
      'Daniel learned that God never forgets His promises. Even when people must wait, God is always working. His plans are good, and His timing is perfect.',
      'Sometimes we pray and hope for answers. We may want things to happen quickly, but we can trust God because He knows the best time. God answered Daniel’s prayer, and God continues to keep His promises to us.',
    ],
    think: 'What is a promise that someone has kept for you? How does it make you feel when someone keeps a promise?',
    remember: 'God always keeps His promises!',
    pray: 'Dear God, thank You because Your promises are always true. Thank You for sending Jesus at the right time. Help us trust Your plans and remember that You always care for us. Amen.',
    activityImage: '/kids/day-4-activity.jpg',
    activityPrompts: [
      'Find the promise. Circle the picture that shows God’s promise coming true.',
      'Waiting for God’s plan. Color the things that help us wait patiently.',
      'My promise picture. Draw how you think heaven will be. Use your imagination!',
    ],
    drawPrompt: 'Draw how you think heaven will be.',
    fillIns: [
      { prompt: 'God sent the angel __________ to Daniel.', answer: 'Gabriel' },
      { prompt: 'The promised Messiah was __________.', answer: 'Jesus' },
      { prompt: 'Jesus came exactly when God had __________.', answer: 'planned' },
    ],
    choice: {
      question: 'What amazing promise did God show Daniel?',
      options: ['That people would never have problems.', 'That the Messiah would come.', 'That Daniel would become a king.'],
      answer: 'That the Messiah would come.',
    },
    match: [
      { left: 'Daniel received an answer', right: 'God sent Gabriel' },
      { left: 'The Messiah came', right: 'Jesus' },
      { left: 'God’s promises', right: 'Always true' },
    ],
    reflections: [
      'Why can we trust God’s promises?',
      'What promise of God makes you happy?',
    ],
    memory: { prompt: '“God always keeps His __________!”', answer: 'promises' },
    journal: [
      { key: 'trust', label: 'Why I can trust God’s promises:', placeholder: 'Write your answer...' },
      { key: 'promise', label: 'A promise of God that makes me happy:', placeholder: 'Write the promise...' },
    ],
  },
  {
    day: 5,
    title: 'The Sure Word of Prophecy',
    lessonTitle: 'God’s Word Is a Light for Me',
    scripture: '“The teaching of the prophets is like a light shining in a dark place. You should pay attention to it until the day begins and the morning star rises in your hearts.” 2 Peter 1:19 (ICB)',
    story: [
      'Have you ever been in a dark room? When it is dark, it can be hard to see where you are going. But when someone turns on a light, you can see the way clearly.',
      'The Bible is like a light for us. God gave us His Word so we can know Him, trust Him, and follow His ways.',
      'A long time ago, God gave messages to His prophets. These messages told people about God’s plans and His promises. Many years later, people saw that God’s promises came true.',
      'The Bible tells us that Jesus would come, and Jesus came just as God promised. This shows us that God’s Word is true and we can trust Him.',
      'Sometimes we may feel afraid because we do not know what will happen. Sometimes things around us can seem confusing. But God knows the future, and He is always in control.',
      'When we listen to God’s Word, it helps us make good choices and reminds us that God is with us. Just like a lamp helps us see in the dark, God’s Word helps our hearts know the right way to go.',
    ],
    think: 'What is something that helps you when you feel afraid? How does God’s Word help you?',
    remember: 'God’s Word guides me like a light!',
    pray: 'Dear God, thank You for giving us the Bible. Help us trust Your Word and follow Your way. Let Your light shine in our hearts every day. Amen.',
    activityImage: '/kids/day-5-activity.jpg',
    activityPrompts: [
      'Which one helps us see in the dark? Circle the correct picture.',
      'The Bible is like a light. Color the pictures that remind us of God’s Word.',
      'Follow the light. Help the child find the way to God.',
    ],
    drawPrompt: 'Draw a light that helps you see the way.',
    fillIns: [
      { prompt: 'The Bible is like a __________ in a dark place.', answer: 'light' },
      { prompt: 'God gave messages to His __________.', answer: 'prophets' },
      { prompt: 'God’s Word helps us __________ Him and trust Him.', answer: 'know' },
    ],
    choice: {
      question: 'Why did God give us prophecy?',
      options: ['To make us afraid of the future.', 'To show us that His Word is true and that we can trust Him.', 'To confuse people.'],
      answer: 'To show us that His Word is true and that we can trust Him.',
    },
    match: [
      { left: 'God’s Word', right: 'Guides our lives' },
      { left: 'Light', right: 'Helps us see the way' },
      { left: 'Bible prophecy', right: 'Shows God’s promises' },
    ],
    reflections: [
      'When you feel afraid, how can God’s Word help you?',
      'What is your favorite Bible story?',
    ],
    memory: { prompt: '“The teaching of the prophets is like a __________ shining in a dark place.”', answer: 'light', reference: '2 Peter 1:19 (ICB)' },
    journal: [
      { key: 'afraid', label: 'When I feel afraid, God’s Word helps me by:', placeholder: 'Write your answer...' },
      { key: 'story', label: 'My favorite Bible story:', placeholder: 'Write the story...' },
    ],
  },
  {
    day: 6,
    title: 'Israel and Prophecy',
    lessonTitle: 'Jesus Is the Savior God Promised',
    scripture: '“Anyone who falls on this stone will be broken to pieces; anyone on whom it falls will be crushed.” Matthew 21:44 (NIV)',
    story: [
      'Have you ever heard a promise and wondered if it would really happen?',
      'Long before Jesus came to earth, God gave Daniel a special prophecy. God told His people that the Messiah, the Savior, would come. God gave Israel time to listen to Him, turn back to Him, and prepare for the Messiah.',
      'Then, at the time God had promised, Jesus came! But many people did not understand that Jesus was the promised Messiah. They expected Him to do something different. God’s prophecy had said that the Messiah would die, not for Himself, but for others.',
      'That is exactly what Jesus did. Jesus died for us because He loves us. He is the Lamb of God who takes away the sin of the world.',
      'After Jesus rose from the dead, He gave His followers an important mission. He told them to tell others about Him, first nearby, and then farther and farther away, until people everywhere could hear the good news.',
      'That mission is ours too. Even when we are little, we can help others know about Jesus. We can tell someone, “Jesus loves you,” pray for others, and show His love by the way we live.',
      'God’s prophecy came true: Jesus came to save us. And now He wants everyone to hear the good news.',
    ],
    think: 'Who is one person you can talk to about Jesus?',
    remember: 'Jesus is the Savior God promised!',
    pray: 'Dear Jesus, thank You for coming just as God promised. Thank You for giving Your life for us. Help us tell others that You love them and that You are our Savior. Amen.',
    activityImage: '/kids/day-6-activity.jpg',
    activityPrompts: [
      'Who is the Savior God promised? Circle the correct picture.',
      'Jesus shows love. Color only the pictures that show Jesus’ love.',
      'Tell someone about Jesus. Draw a person you would like to tell: “Jesus loves you!”',
    ],
    drawPrompt: 'Draw a person you would like to tell, “Jesus loves you!”',
    fillIns: [
      { prompt: 'God promised that the __________ would come.', answer: 'Messiah' },
      { prompt: 'Jesus died for __________ because He loves us.', answer: 'us' },
      { prompt: 'Jesus wants everyone to hear the __________ news.', answer: 'good' },
    ],
    choice: {
      question: 'Why did Jesus die?',
      options: ['Because He made a mistake.', 'Because He loves us and wanted to save us.', 'Because He wanted people to be sad.'],
      answer: 'Because He loves us and wanted to save us.',
    },
    match: [
      { left: 'The Messiah', right: 'Jesus' },
      { left: 'Jesus’ died', right: 'For all of us' },
      { left: 'Jesus’ mission', right: 'Share the good news' },
    ],
    reflections: [
      'How can you show Jesus’ love to someone today?',
      'Who can you tell about Jesus?',
    ],
    memory: { prompt: '“Jesus is the Savior God __________!”', answer: 'promised' },
    journal: [
      { key: 'love', label: 'How I can show Jesus’ love today:', placeholder: 'Write your idea...' },
      { key: 'tell', label: 'Someone I can tell about Jesus:', placeholder: 'Write a name...' },
    ],
  },
  {
    day: 7,
    title: 'The Longest Time Prophecy',
    lessonTitle: 'Jesus Is Helping Us in Heaven',
    scripture: '“He said to me, ‘It will take 2,300 evenings and mornings; then the sanctuary will be reconsecrated.’” Daniel 8:14 (NIV)',
    story: [
      'Have you ever wondered what Jesus is doing in heaven right now?',
      'Long ago, God gave Daniel a prophecy about 2,300 days. In Bible prophecy, these days represent years. When those years were counted, they reached the year 1844.',
      'Daniel’s prophecy said that the sanctuary would be cleansed. But this was not a temple on earth. The Bible tells us that there is a sanctuary in heaven, and Jesus is there working for us.',
      'Jesus is our heavenly High Priest. That means He stands before God for us. When we do something wrong, we do not need to hide from God. We can tell Jesus we are sorry and ask Him to forgive us.',
      'The Bible promises that when we confess our sins, Jesus forgives us and makes us clean. The Bible also tells us that there is a judgment in heaven. God knows everything about us, and Jesus is there for us.',
      'Because Jesus loves us, we can trust Him and ask Him to prepare our hearts for His return. One day, Jesus’ work in heaven will be finished, and He will come again!',
    ],
    think: 'Is there something you would like to tell Jesus and ask Him to forgive today?',
    remember: 'Jesus forgives me and is preparing me for His return!',
    pray: 'Dear Jesus, thank You for being our High Priest in heaven. Please forgive us when we do wrong and make our hearts clean. Help us love You, worship You, and be ready for the day You come again. Amen.',
    activityImage: '/kids/day-7-activity.jpg',
    activityPrompts: [
      'Where is Jesus helping us? Circle the correct picture.',
      'Jesus forgives me. Color the pictures that show asking Jesus for forgiveness.',
      'My clean heart. Draw a heart and decorate it. Say: “Jesus helps make my heart clean.”',
    ],
    drawPrompt: 'Draw a heart and decorate it.',
    fillIns: [
      { prompt: 'Jesus is our High __________ in heaven.', answer: 'Priest' },
      { prompt: 'Jesus helps us when we ask Him for __________.', answer: 'forgiveness' },
      { prompt: 'Jesus is preparing us for His __________.', answer: 'return' },
    ],
    choice: {
      question: 'What does Jesus do for us in heaven?',
      options: ['He forgets about us.', 'He helps us and forgives our sins.', 'He leaves us alone.'],
      answer: 'He helps us and forgives our sins.',
    },
    match: [
      { left: 'Sanctuary in heaven', right: 'Where Jesus works for us' },
      { left: 'Jesus our High Priest', right: 'Helps and forgives us' },
      { left: 'Jesus our Mediator', right: 'Gives us His forgiveness' },
    ],
    reflections: [
      'Why can we come to Jesus when we make mistakes?',
      'How can you show Jesus that you love Him?',
    ],
    memory: { prompt: '“Jesus forgives me and is preparing me for His __________!”', answer: 'return' },
    journal: [
      { key: 'mistakes', label: 'Why I can come to Jesus when I make mistakes:', placeholder: 'Write your answer...' },
      { key: 'love', label: 'How I can show Jesus I love Him:', placeholder: 'Write your answer...' },
    ],
  },
  {
    day: 8,
    title: 'The Prophetic Little Book',
    lessonTitle: 'God Helps Us Understand His Word',
    scripture: '“Many will be purified, made spotless and refined, but the wicked will continue to be wicked. None of the wicked will understand, but those who are wise will understand.” Daniel 12:10 (NIV)',
    story: [
      'Have you ever had to wait before you could understand something? Maybe a puzzle looked confusing at first, but later the pieces began to fit together.',
      'Daniel also had questions. God revealed important things about the future to Daniel, but he did not understand everything. God told him that some of these prophecies would be understood later, at the time of the end.',
      'Many years later, John saw something special in a vision. He saw an angel holding an open little book. John was told to eat the book. It tasted sweet like honey, but afterward it made his stomach bitter. What did that mean? The little book pointed to Daniel’s prophecies.',
      'After the long period of 1,260 years ended in 1798, people began studying Daniel’s prophecies with great interest. They were especially excited about the prophecy that reached 1844. Many believed Jesus would return that year. Thinking about seeing Jesus was very sweet! But Jesus didn’t return in 1844. The people were very disappointed. That experience was very bitter.',
      'They did not stop studying the Bible. They studied again and learned that they had misunderstood what the prophecy meant. Then God gave them an important mission: “You must prophesy again.” They were to keep sharing God’s message and telling others that Jesus is coming again.',
      'We can learn from them, too. When we do not understand something in the Bible, we should keep learning, praying, and trusting God. He will help us understand His Word.',
    ],
    think: 'What should we do when we do not understand something in the Bible?',
    remember: 'God helps us understand His Word and share the good news that Jesus is coming again!',
    pray: 'Dear God, thank You for giving us Your Word. Help us have wise and teachable hearts. Help us understand Your messages and tell others that Jesus is coming again. Amen.',
    activityImage: '/kids/day-8-activity.jpg',
    activityPrompts: [
      'What helps us learn about God? Circle the correct picture.',
      'Sweet or bitter? Color with red what is sweet and with blue what is bitter.',
      'Learning from God. Draw yourself reading the Bible. Say: “God helps me understand His Word.”',
    ],
    drawPrompt: 'Draw yourself reading the Bible.',
    fillIns: [
      { prompt: 'Daniel’s prophecies were not understood until the time of the __________.', answer: 'end' },
      { prompt: 'John saw an angel holding a little __________.', answer: 'book' },
      { prompt: 'The little book tasted sweet like __________.', answer: 'honey' },
    ],
    choice: {
      question: 'What did God’s people do after their disappointment?',
      options: ['They stopped studying the Bible.', 'They studied God’s Word again and shared His message.', 'They forgot about God.'],
      answer: 'They studied God’s Word again and shared His message.',
    },
    match: [
      { left: 'Little book', right: 'God’s prophetic message' },
      { left: 'Sweet', right: 'Hope and excitement' },
      { left: 'Bitter', right: 'Disappointment' },
    ],
    reflections: [
      'What should you do when you do not understand something in the Bible?',
      'Why is it important to keep learning about God?',
    ],
    memory: { prompt: '“God helps us understand His __________.”', answer: 'Word' },
    journal: [
      { key: 'learn', label: 'When I do not understand the Bible, I can:', placeholder: 'Write your answer...' },
      { key: 'why', label: 'Why it is important to keep learning about God:', placeholder: 'Write your answer...' },
    ],
  },
  {
    day: 9,
    title: 'Three Angels at the End',
    lessonTitle: 'Stay Close to Jesus and Be Ready',
    scripture: '“Take your sickle and reap, because the time to reap has come, for the harvest of the earth is ripe.” Revelation 14:15 (NIV)',
    story: [
      'Have you ever seen fruit growing on a tree? At first, it is small and not ready to eat. But little by little, it grows until it is ripe and ready to be picked.',
      'The Bible uses a harvest to teach us something about Jesus coming again. In Revelation 14, God shows us three important scenes. First, we see God’s people with Jesus. Then we hear the messages of three angels helping people get ready. Finally, we see Jesus coming again!',
      'Jesus is like a farmer who waits until the harvest is ready. He wants His people to be ready.',
      'What does being ready mean? The Bible says God’s people follow Jesus, obey God, and keep trusting Him. They love Jesus so much that they want to stay close to Him every day.',
      'Being ready does not mean being afraid. It means having Jesus in our hearts. We can talk to Him, listen to His Word, obey Him, and ask the Holy Spirit for help.',
      'Even when difficult things happen, Jesus does not leave His people. He stays close to them. And one day, when the harvest is ready, Jesus will come again and take His people home!',
    ],
    think: 'What can you do today to stay close to Jesus?',
    remember: 'I want to stay close to Jesus and be ready when He comes!',
    pray: 'Dear Jesus, thank You for loving us and staying close to us. Help us follow You, obey You, and keep You in our hearts. Please prepare us for the wonderful day when You come again. Amen.',
    activityImage: '/kids/day-9-activity.jpg',
    activityPrompts: [
      'The harvest is ready. Circle the things that are ready to harvest.',
      'Stay close to Jesus. Color the pictures that help you stay close to Jesus.',
      'Get ready for Jesus. Draw something you can do to show Jesus you love Him.',
    ],
    drawPrompt: 'Draw something you can do to show Jesus you love Him.',
    fillIns: [
      { prompt: 'Revelation 14 talks about three __________.', answer: 'angels' },
      { prompt: 'Jesus comes when the earth’s __________ is ready.', answer: 'harvest' },
      { prompt: 'God’s people stay close to __________.', answer: 'Jesus' },
    ],
    choice: {
      question: 'What does it mean to be prepared for the return of Jesus?',
      options: ['To be afraid all the time.', 'To love Jesus, follow Him, and trust Him.', 'To forget about God.'],
      answer: 'To love Jesus, follow Him, and trust Him.',
    },
    match: [
      { left: 'Harvest', right: 'People ready for Jesus' },
      { left: 'Three angels', right: 'Messages that prepare people' },
      { left: 'Jesus’ return', right: 'Taking His people home' },
    ],
    reflections: [
      'How can you stay close to Jesus every day?',
      'What is something you want to do to show Jesus you love Him?',
    ],
    memory: { prompt: '“I want to stay close to __________ and be ready when He comes!”', answer: 'Jesus' },
    journal: [
      { key: 'close', label: 'How I can stay close to Jesus every day:', placeholder: 'Write your answer...' },
      { key: 'show', label: 'Something I want to do to show Jesus I love Him:', placeholder: 'Write your idea...' },
    ],
  },
  {
    day: 10,
    title: 'All Things New',
    lessonTitle: 'Jesus Makes All Things New',
    scripture: '“He will wipe every tear from their eyes. There will be no more death or mourning or crying or pain, for the old order of things has passed away.” He who was seated on the throne said, “I am making everything new!” Revelation 21:4–5 (NIV)',
    story: [
      'Have you ever cried because you were hurt or sad? God sees every tear.',
      'The Bible tells us that one day, when Jesus comes, everything sad will be gone. There will be no more pain, no more crying, and no more death. We will see Jesus, face to face, and He will make all things new. What a wonderful promise!',
      'But the Bible also teaches us that Jesus can begin making things new in us today.',
      'When we trust Jesus, He forgives us and cleans our hearts. He helps us become new people who love Him. His Holy Spirit helps us think kind thoughts, make good choices, forgive others, and grow more like Jesus.',
      'We do not have to wait until heaven to begin a new life with Jesus. We can ask Him to be with us today and every day.',
      'Jesus wants to help and guide us. He wants us to give Him our future, our thoughts, and our hearts because He knows what is best for us. And someday, Jesus will finish what He has begun. He will come again and make everything new, as He promised.',
    ],
    think: 'What would you like Jesus to help make new in your heart today?',
    remember: 'Jesus can make my heart new today, and one day He will make everything new!',
    pray: 'Dear Jesus, thank You for promising a world without sadness, pain, or tears. Forgive me, make my heart new, and help me follow You every day. I want to be ready when You come and make all things new. Amen.',
    activityImage: '/kids/day-10-activity.jpg',
    activityPrompts: [
      'What will it be like in heaven? Circle the happy things.',
      'A new heart. Draw a heart on the picture that shows an act of love.',
      'My new Earth picture. Draw something you would like to see when Jesus makes all things new.',
    ],
    drawPrompt: 'Draw something you would like to see when Jesus makes all things new.',
    fillIns: [
      { prompt: 'God will wipe away every __________.', answer: 'tear' },
      { prompt: 'There will be no more death, sadness, crying, or __________.', answer: 'pain' },
      { prompt: 'Jesus said, “I make everything __________.”', answer: 'new' },
    ],
    choice: {
      question: 'What will happen when Jesus comes again?',
      options: ['Everything will stay the same.', 'Jesus will make all things new.', 'People will forget God.'],
      answer: 'Jesus will make all things new.',
    },
    match: [
      { left: 'Jesus’ return', right: 'A new world' },
      { left: 'Forgiveness', right: 'A new heart' },
      { left: 'God’s promise', right: 'No more pain' },
    ],
    reflections: [
      'What are you most excited about in God’s new world?',
      'How can Jesus help make your heart new today?',
    ],
    memory: { prompt: '“Behold, I make all things __________!”', answer: 'new', reference: 'Revelation 21:5' },
    journal: [
      { key: 'excited', label: 'What I am most excited about in God’s new world:', placeholder: 'Write your answer...' },
      { key: 'heart', label: 'How Jesus can help make my heart new today:', placeholder: 'Write your prayer...' },
    ],
  },
]
