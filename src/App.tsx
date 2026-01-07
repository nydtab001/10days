import { useState, useEffect } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { PrayerJournal } from './components/PrayerJournal'
import { Footer } from './components/Footer'
import { ScrollToTop } from './components/ScrollToTop'
import { InstallPrompt } from './components/InstallPrompt'

interface PrayerDay {
  day: number
  title: string
  scripture: string
  sections: {
    timeAlone?: string
    prayer?: string
    exploreWord?: { points: string[] }
    insights?: { author: string; content: string }
    prayerFocus?: string
    familyCircle?: string
    connectActivity?: string
    // Page 2 sections
    prayerForHolySpirit?: { title: string; content: string }
    exploreWord2?: { points: string[] }
    insights2?: { author: string; content: string }
    prayerFocus2?: string
    churchFamily?: {
      title: string
      firstEveningMeeting?: { title: string; content: string }
      groupActivity?: string
      welcome?: { title: string; content: string }
      worshipInPrayer?: { 
        title: string
        leaderInstructions: string
        praise: { intro: string; points: string[] }
        // Page 3 sections
        singPraise?: string
        confess?: { points: string[] }
        repent?: { points: string[] }
        ask?: { points: string[] }
        testify?: { title: string; content: string }
        connectActivity?: { title: string; content: string }
        worshipInWord?: { points: string[] }
        insights?: { author: string; content: string }
        prayerFocus?: { paragraphs: string[] }
        appeal?: string
      }
    }
    // Page 4 section
    challenge24Hour?: { title: string; content: string }
  }
}

interface JournalSections {
  prayer: string
  reflections: string
  requests: string
  answers: string
}

interface SabbathCelebration {
  title: string
  introduction: string[]
  theme: {
    year: string
    title: string
  }
  themeVerses: {
    intro: string
    verses: string[]
  }
  hymns: {
    title: string
    list: string[]
  }
  sermonIdeas: {
    title: string
    sections: {
      title: string
      content: string
    }[]
  }
  otherIdeas: {
    title: string
    content: string
  }
}

function App() {
  const [currentDay, setCurrentDay] = useState(1)
  const [notes, setNotes] = useState<Record<number, JournalSections>>({})

  // Scroll to top when changing days
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [currentDay])

  // Load notes from localStorage on mount
  useEffect(() => {
    const savedNotes = localStorage.getItem('prayerNotes')
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes))
    }
  }, [])

  // Save notes to localStorage whenever they change
  useEffect(() => {
    if (Object.keys(notes).length > 0) {
      localStorage.setItem('prayerNotes', JSON.stringify(notes))
    }
  }, [notes])

  const handleNotesChange = (day: number, section: keyof JournalSections, value: string) => {
    setNotes(prev => ({
      ...prev,
      [day]: {
        ...(prev[day] || {}),
        [section]: value
      }
    }))
  }

  const prayerDays: PrayerDay[] = [
    {
      day: 1,
      title: "Know Jesus as Our Living Savior",
      scripture: "Acts 1:1-3",
      sections: {
        timeAlone: "Time Alone with God",
        prayer: "Claim Psalm 119:105 in prayer. Ask God to send the Holy Spirit to make the written Word a light for your faith walk.",
        exploreWord: {
          points: [
            "Read Acts 1:1-3. What does this passage teach you about Jesus?",
            "Explore the four Gospels to see how many times Jesus revealed Himself ALIVE to His followers after His resurrection. (See Matt. 28:9-20; Mark 16:9-20; Luke 24:13-53; John 20:14 to 21:25.)"
          ]
        },
        insights: {
          author: "Ellen White",
          content: "For forty days Christ remained on the earth, preparing the disciples for the work before them and explaining that which heretofore they had been unable to comprehend. He spoke of the prophecies concerning His advent, His rejection by the Jews, and His death, showing that every specification of these prophecies had been fulfilled. He told them that they were to regard this fulfillment of prophecy as an assurance of the power that would attend them in their future labors. \"Then opened He their understanding,\" we read, \"that they might understand the Scriptures, and said unto them, This it is written, and thus it behooved Christ to suffer, and to rise from the dead the third day: and that repentance and remission of sins should be preached in His name among all nations, beginning at Jerusalem.\" And He added, \"Ye are witnesses of these things.\"\n\nDuring these days that Christ spent with His disciples, they gained a new experience. As they heard their beloved Master explaining the Scriptures in the light of all that had happened, their faith in Him was fully established. They reached the place where they could say, \"I know whom I have believed.\" 2 Timothy 1:12. They began to realize the nature and extent of their work, to see that they were to proclaim to the world the truths entrusted to them. The events of Christ's life, His death and resurrection, the prophecies pointing to these events, the mysteries of the plan of salvation, the power of Jesus for the remission of sins—to all these things they had been witnesses, and they were to make them known to the world. They were to proclaim the gospel of peace and salvation through repentance and the power of the Saviour. (The Acts of the Apostles, pp. 26, 27)"
        },
        prayerFocus: "Take a few moments to think over your life. Tell God some ways Jesus has shown you that He is alive! Thank God that Jesus Christ has revealed Himself through answers to prayer as the living Savior.",
        familyCircle: "Family/Friend Circle",
        connectActivity: "Invite each friend or family member to briefly describe something without naming what it is. Give one reason why you know it is alive. Everyone should try guessing what you are describing. (For example: It has wings and is attracted to beauty in the fields. I know that it is alive because it flutters without a breeze!)",
        // Page 2 content
        prayerForHolySpirit: {
          title: "Prayer for the Holy Spirit",
          content: "Pray together for the Holy Spirit. Claim the promise of Luke 11:13."
        },
        exploreWord2: {
          points: [
            "Read Luke 1:1–4 and Acts 1:1–3. Why did Luke write the Gospel of Luke and the book of Acts?",
            "How does Luke's account in Luke 24:36–43 illustrate Acts 1:3?"
          ]
        },
        insights2: {
          author: "Ellen White",
          content: "Before ascending to heaven, Christ gave His disciples their commission. He told them that they were to be the executors of the will in which He bequeathed to the world the treasures of eternal life. You have been witnesses of My life of sacrifice in behalf of the world, He said to them. You have seen My labors for Israel. And although My people would not come to Me that they might have life, although priests and rulers have done unto Me as they listed, although they have rejected Me, they shall have still another opportunity of accepting the Son of God. You have seen that all who come to Me confessing their sins, I freely receive. Him that cometh to Me I will in no wise cast out. To you, My disciples, I commit this message of mercy. It is to be given to both Jews and Gentiles—to Israel, first, and then to all nations, tongues, and peoples. All who believe are to be gathered into one church. (The Acts of the Apostles, pp. 27, 28)"
        },
        prayerFocus2: "Pray together that each person in your family and friendship circle will know Jesus as the living Savior. After praying this for each other, pray by name for family and friends who do not know Jesus in a personal, living way.",
        churchFamily: {
          title: "Church Family",
          firstEveningMeeting: {
            title: "Procedure for First Evening Meeting",
            content: "On the first night of 10 Days of Prayer, form participants into multi-generational groups of six or fewer people. Each group will be led by one adult prayer leader, as described in the leader's guide. Participants can remain in the same groups for all 10 days. (If new people attend on later nights, help them get connected to an existing group, or start a new group if necessary.)"
          },
          groupActivity: "Each night, participants can sit with their groups while a prayer leader guides everyone through prayer and activities from up front. Small-group leaders will facilitate discussion in their groups when prompted. As small groups meet and pray together, sometimes they will pray and discuss with members of their small group, and sometimes they will be prompted to pray silently. A flexible, tactful prayer leader can move smoothly between activities and adapt material for local needs.",
          welcome: {
            title: "Welcome",
            content: ""
          },
          worshipInPrayer: {
            title: "Worship in Prayer",
            leaderInstructions: "LEADER TO EVERYONE: Sit with your small groups. Our prayer team will invite your small group to pray through the Word of God together. After praying for a few minutes, you will hear the prayer team begin to sing one stanza of a song. When you do, please transition from prayer to song.",
            praise: {
              intro: "Praise:",
              points: [
                "(SMALL GROUPS) With your Bibles open to Isaiah 53, look for specific qualities of Jesus. Give God praise for each quality of Jesus."
              ]
            },
            singPraise: "(EVERYONE) Sing a song of praise.",
            confess: {
              points: [
                "(SMALL GROUPS) Read Isaiah 53:5. Take time for private confession of sins.",
                "(EVERYONE) Sing a song of God's grace."
              ]
            },
            ask: {
              points: [
                "(SMALL GROUPS) Read John 16:13. Pray for the Holy Spirit to come and teach us the truth.",
                "(EVERYONE) Sing of the Holy Spirit."
              ]
            },
            connectActivity: {
              title: "Connect Activity",
              content: "LEADER TO EVERYONE: Team up in twos or threes. Ask each other, \"What three things would you like people to know about you?\" Share with each other for several minutes. We all have many interesting facts we could learn about one another. After Jesus died on the cross and was resurrected from the grave, He had something special He wanted everyone to know about Himself."
            },
            worshipInWord: {
              points: [
                "Read Acts 1:1–3. Please notice in verse 3 something that Jesus wanted everyone to know. Jesus \"presented Himself ALIVE after His suffering, by many convincing proofs.\"",
                "Read Luke 24:13–32. Especially notice verse 27. What did Jesus do to reveal Himself to the two disciples?",
                "Notice verse 32. What was the personal testimony of the two disciples after they realized they had been with the living Savior?"
              ]
            },
            insights: {
              author: "Ellen White",
              content: "Thus Christ discoursed to His disciples, opening their minds that they might understand the Scriptures. The disciples were weary, but the conversation did not flag. Words of life and assurance fell from the Saviour's lips. But still their eyes were holden. As He told them of the overthrow of Jerusalem, they looked upon the doomed city with weeping. But little did they yet suspect who their traveling companion was. They did not think that the subject of their conversation was walking by their side. And Christ referred to Himself as though He were another person. They thought that He was one of those who had been in attendance at the great feast, and who was now returning to his home. He walked as carefully as they over the rough stones, now and then halting with them for a little rest. Thus they proceeded along the mountainous road, while the One who was soon to take His position at God's right hand, and who could say, \"All power is given unto Me in heaven and in earth,\" walked beside them. Matthew 28:18. (The Desire of Ages, p. 800)"
            },
            prayerFocus: {
              paragraphs: [
                "LEADER TO EVERYONE: Sometimes as Christians, we act as if Jesus Christ were still in the grave! Jesus spent 40 days after His resurrection personally reassuring His faithful followers that He was the LIVING Savior.",
                "Let's pray in our groups that we will not be blind to our living Savior. Let's pray that God would open our eyes to know Jesus is alive and present in our lives by the power of the Holy Spirit."
              ]
            },
            appeal: "LEADER TO EVERYONE: Who here tonight is convicted of their need to recommit their hearts to the living Savior and to know Him more each day? I invite all who want to recommit their hearts to Jesus as the living Savior to kneel right where you are."
          }
        },
        challenge24Hour: {
          title: "24-Hour Challenge",
          content: "LEADER TO EVERYONE: Sometime in the next 24 hours, turn off all electronics for 10 minutes. Read Psalm 46 privately—just you and God. Praise Jesus Christ for being the living God! Ask the Holy Spirit to put one person on your heart, and share with that person one reason that you know Jesus is alive. Read Acts 1:6-8 in preparation for tomorrow."
        }
      }
    },
    {
      day: 2,
      title: "Align with Kingdom Priorities",
      scripture: "Acts 1:6-8",
      sections: {
        timeAlone: "Time Alone with God",
        prayer: "",
        exploreWord: {
          points: [
            "Read Acts 1:6-8. What priority did the disciples have on their minds?",
            "What priority did Jesus have for His disciples?",
            "What priorities take up most of your energy?"
          ]
        },
        insights: {
          author: "Ellen White",
          content: "Before ascending to heaven, Christ gave His disciples their commission. He told them that they were to be the executors of the will in which He bequeathed to the world the treasures of eternal life. You have been witnesses of My life of sacrifice in behalf of the world, He said to them. You have seen My labors for Israel. And although My people would not come to Me that they might have life, although priests and rulers have done unto Me as they listed, although they have rejected Me, they shall have still another opportunity of accepting the Son of God. You have seen that all who come to Me confessing their sins, I freely receive. Him that cometh to Me I will in no wise cast out. To you, My disciples, I commit this message of mercy. It is to be given to both Jews and Gentiles—to Israel, first, and then to all nations, tongues, and peoples. All who believe are to be gathered into one church. (The Acts of the Apostles, pp. 27, 28)"
        },
        prayerFocus: "Surrender your personal priorities to Jesus as Lord. Ask God to make His kingdom your priority!",
        familyCircle: "Family/Friend Circle",
        connectActivity: "Invite everyone to stand up and close their eyes. With all eyes closed, organize yourselves in a straight line without touching each other. You may use only your voices to form a line. After you form your line, open your eyes. How did you do?",
        prayerForHolySpirit: {
          title: "Prayer for the Holy Spirit",
          content: "Pray together, \"Oh Lord, open our eyes by the Holy Spirit so we can be united in Your mission for us.\""
        },
        exploreWord2: {
          points: [
            "Read Acts 1:6-8. Compare James and John's request in Mark 10:35-37 with the disciples' question in Acts 1:6. What theme occupied the disciples' minds?",
            "Read Acts 1:7. What does Jesus' response to the disciples say to your family about your concerns for the future?"
          ]
        },
        insights2: {
          author: "Ellen White",
          content: "The gospel commission is the great missionary charter of Christ's kingdom. The disciples were to work earnestly for souls, giving to all the invitation of mercy. They were not to wait for the people to come to them; they were to go to the people with their message. (The Acts of the Apostles, p. 28)"
        },
        prayerFocus2: "Make a circle on your knees in prayer. Unite in asking God to give you His heart for His priorities. Ask for His promise of the Holy Spirit so that you may be His witnesses wherever you go.",
        churchFamily: {
          title: "Church Family",
          welcome: {
            title: "Welcome",
            content: ""
          },
          worshipInPrayer: {
            title: "Worship in Prayer",
            leaderInstructions: "LEADER TO EVERYONE: Sit with your small groups. Our prayer team will invite your small group to pray through the Word of God together. After praying for a few minutes, you will hear the prayer team begin to sing one stanza of a song. When you do, please transition from prayer to song.",
            praise: {
              intro: "Praise:",
              points: [
                "(SMALL GROUPS) With your Bibles open to Luke 19:10, think of names for Jesus that describe His priorities (for example: Shepherd). Praise Him for these names!",
                "(EVERYONE) Sing a song of praise."
              ]
            },
            singPraise: "",
            repent: {
              points: [
                "(SMALL GROUPS) Read Luke 19:8. Zacchaeus repented from his sins. Ask God to help you live a life of repentance.",
                "(EVERYONE) Sing a song of repentance."
              ]
            },
            ask: {
              points: [
                "(SMALL GROUPS) Read John 14:16. Pray for the Holy Spirit to come and be our Helper.",
                "(EVERYONE) Sing a song of the Holy Spirit."
              ]
            },
            testify: {
              title: "Testify",
              content: "(SMALL GROUPS)\nForm groups of two or three within your small groups. Ask and answer: \"What did God help you do with yesterday's 24-Hour Challenge?\"\n\n(Yesterday's 24-Hour Challenge: Sometime in the next 24 hours, turn off all electronics for 10 minutes. Read Psalm 46 privately—just you and God. Praise Jesus Christ for being the living God! Ask the Holy Spirit to put one person on your heart, and share with that person one reason that you know Jesus is alive. Read Acts 1:6-8 in preparation for tomorrow.)"
            },
            connectActivity: {
              title: "Connect Activity",
              content: "LEADER TO EVERYONE: Stand in a circle with your small group. Think of one important chore that is currently on your to-do list (such as paying bills, jogging, or repairing a car). Take turns silently acting out that activity while others guess what it is. We all have many priorities—both urgent and important—but what are God's priorities for us?"
            },
            worshipInWord: {
              points: [
                "Read Acts 1:6, 7 and Matthew 6:33. How do Jesus' words in Matthew 6:33 give meaning to His words in Acts 1:6, 7?",
                "Read Ecclesiastes 3:1-11. What can we learn in this passage about the gift of time and priorities?"
              ]
            },
            insights: {
              author: "Ellen White",
              content: "The disciples were to carry their work forward in Christ's name. Their every word and act was to fasten attention on His name, as possessing that vital power by which sinners may be saved. Their faith was to center in Him who is the source of mercy and power. In His name they were to present their petitions to the Father, and they would receive answer. They were to baptize in the name of the Father, the Son, and the Holy Spirit. Christ's name was to be their watchword, their badge of distinction, their bond of union, the authority for their course of action, and the source of their success. Nothing was to be recognized in His kingdom that did not bear His name and superscription. (The Acts of the Apostles, p. 28)"
            },
            prayerFocus: {
              paragraphs: [
                "LEADER TO EVERYONE: Pray for the priorities of Christ's kingdom. Pray for Christ's heart for the lost to become your heart."
              ]
            },
            appeal: "LEADER TO EVERYONE: Who here tonight is convicted that their life priorities in these last days are not the priorities of Jesus Christ? I invite you to join me in asking God to re-order our priorities to match His Kingdom priorities."
          }
        },
        challenge24Hour: {
          title: "24-Hour Challenge",
          content: "LEADER TO EVERYONE: List your four top priorities in life right now—being honest about the present reality of where your heart and focus are. Pray and read James 1:5-8. Ask God what He wants you for your top priorities to be. Make a list and place it where you will see it every day. With God's help, take a faith step now to live according to His priorities for your life! Read Acts 1:9-11 in preparation for tomorrow."
        }
      }
    },
    {
      day: 3,
      title: "Meet Jesus When He Surprises Us",
      scripture: "Acts 1:9-11",
      sections: {
        timeAlone: "Time Alone with God",
        prayer: "",
        exploreWord: {
          points: [
            "Read John 14:1-3. What is Jesus personally preparing before He returns?",
            "Read Acts 1:9-11. How will Jesus return?"
          ]
        },
        insights: {
          author: "Ellen White",
          content: "When the time came for Christ to ascend to His Father, He led the disciples out as far as Bethany. Here He paused, and they gathered about Him. With hands outstretched in blessing, as if in assurance of His protecting care, He slowly ascended from among them. \"It came to pass, while He blessed them, He was parted from them, and carried up into heaven.\" Luke 24:51. (The Acts of the Apostles, p. 32)\n\nWhile the disciples were gazing upward to catch the last glimpse of their ascending Lord, He was received into the rejoicing ranks of heavenly angels. As these angels escorted Him to the courts above, they sang in triumph, \"Sing unto God, ye kingdoms of the earth; O sing praises unto the Lord, to Him that rideth upon the heavens of heavens. . . . Ascribe ye strength unto God: His excellency is over Israel, and His strength is in the heavens.\" Psalm 68:32-34, margin. (The Acts of the Apostles, pp. 32, 33)"
        },
        prayerFocus: "Ask God to prepare your heart to meet Jesus soon.",
        familyCircle: "Family/Friend Circle",
        connectActivity: "1. Invite everyone to think about how many minutes you like to arrive before or after a scheduled appointment.\n2. Ask everyone who likes to arrive early to raise their fingers indicating how many minutes they like to arrive early.\n3. Ask everyone who is comfortable arriving later to raise their fingers indicating how many minutes they are willing to arrive late.",
        prayerForHolySpirit: {
          title: "Prayer for the Holy Spirit",
          content: ""
        },
        exploreWord2: {
          points: [
            "Read Matthew 24:42-44. How will Jesus' second coming be like a thief?",
            "How may we best prepare for Jesus to return?"
          ]
        },
        insights2: {
          author: "Ellen White",
          content: "The promise of Christ's second coming was ever to be kept fresh in the minds of His disciples. The same Jesus whom they had seen ascending into heaven, would come again, to take to Himself those who here below devote themselves to His service. The same voice that had said to them, \"Lo, I am with you alway, even unto the end,\" would bid them welcome to His presence in the heavenly kingdom. (The Acts of the Apostles, p. 33)"
        },
        prayerFocus2: "Pray together that the Holy Spirit will prepare each person in your circle to meet Jesus when He returns.",
        churchFamily: {
          title: "Church Family",
          welcome: {
            title: "Welcome",
            content: ""
          },
          worshipInPrayer: {
            title: "Worship in Prayer",
            leaderInstructions: "LEADER TO EVERYONE: Sit with your small groups. Our prayer team will invite your small group to pray through the Word of God together. After praying for a few minutes, you will hear the prayer team begin to sing one stanza of a song. When you do, please transition from prayer to song.",
            praise: {
              intro: "Praise Jesus for His coming!",
              points: [
                "(SMALL GROUPS) Read Revelation 22:7, 12, 13, 20. Choose one of these promises and praise Jesus for what the promise says about Him.",
                "(EVERYONE) Sing a song about Jesus' second coming."
              ]
            },
            singPraise: "",
            repent: {
              points: [
                "(SMALL GROUPS) Read Revelation 22:10, 11. Pray for God to call us all to repentance while we have time to turn to Him.",
                "(EVERYONE) Sing a song of repentance."
              ]
            },
            ask: {
              points: [
                "(SMALL GROUPS) Read Revelation 22:17. Ask to receive the Holy Spirit to meet our spiritual thirst. Pray to find our joy, peace, and love in the Holy Spirit.",
                "(EVERYONE) Sing a song of the Holy Spirit."
              ]
            },
            testify: {
              title: "Testify",
              content: "(SMALL GROUPS)\nForm groups of two or three within your small groups. Ask and answer: \"What did God help you do with yesterday's 24-Hour Challenge?\"\n\n(Yesterday's 24-Hour Challenge: List your four top priorities in life right now—being honest about the present reality of where your heart and focus are. Pray and read James 1:5-8. Ask God what He wants your top four priorities to be. Make a list and place it where you will see it every day. With God's help, take a faith step now to live according to His priorities for your life! Read Acts 1:9-11 in preparation for tomorrow.)"
            },
            connectActivity: {
              title: "Connect Activity",
              content: "LEADER TO EVERYONE: Stand in a circle with your small group. Ask each person to take turns acting out something that is difficult to wait for in life. Group members may guess what each person is acting out."
            },
            worshipInWord: {
              points: [
                "Read 1 Thessalonians 4:16-18. What is it that will make Jesus' coming the best day on this planet?",
                "Read Matthew 25:1-13. What can we learn from this parable about preparing for Jesus' soon coming?"
              ]
            },
            insights: {
              author: "Ellen White",
              content: "After the Saviour's ascension, the sense of the divine presence, full of love and light, was still with them. It was a personal presence. Jesus, the Saviour, who had walked and talked and prayed with them, who had spoken hope and comfort to their hearts, had, while the message of peace was upon His lips, been taken from them into heaven. It was Christ Himself who had received Him, His words had come to them, \"Lo, I am with you alway, even unto the end.\" Matthew 28:20. He had ascended to heaven in the form of humanity. They knew that He was before the throne of God, their Friend and Saviour still; that His sympathies were unchanged; that He would forever be identified with suffering humanity. They knew that He was presenting before God the merit of His blood, showing His wounded hands and feet as a remembrance of the price He had paid for His redeemed ones; and this thought strengthened them to endure reproach for His sake. Their union with Him was stronger now than when He was with them in person. The light and love and power of an indwelling Christ shone out through them, so that men, beholding, marveled. (The Acts of the Apostles, p. 65)"
            },
            prayerFocus: {
              paragraphs: [
                "LEADER TO EVERYONE: Pray together for God to give us urgency in preparing to meet Jesus face to face at His second coming."
              ]
            },
            appeal: "LEADER TO EVERYONE: Jesus is preparing a place for you to live with Him in eternity. Who here tonight needs the Holy Spirit to help you prepare for Jesus' soon coming? Please come and join me in prayer."
          }
        },
        challenge24Hour: {
          title: "24-Hour Challenge",
          content: "Ask God, \"What do You need to do in my relationship with Jesus so that I am ready to meet Him in person when He comes?\" Open your heart to whatever God wants to do in you. If He impresses you to do something, take that step in your relationship with Him. Read Acts 1:12-14 in preparation for tomorrow."
        }
      }
    },
    {
      day: 4,
      title: "Humbly Come Together in the Mind of Christ",
      scripture: "Acts 1:12-14",
      sections: {
        timeAlone: "Time Alone with God",
        prayer: "",
        exploreWord: {
          points: [
            "Read Acts 1:12-14. In the list of those who were in the upper room, who surprises you most? Why?",
            "Read Romans 3:23. How does this truth call us all to have humility in how we view each other?"
          ]
        },
        insights: {
          author: "Ellen White",
          content: "As the disciples came back from the fulfillment of the promise, they humbled their hearts in true repentance and confessed their unbelief. As they called to remembrance the words that Christ had spoken to them before His death they understood more fully their meaning. Truths which had passed from their memory were again brought to their minds, and they repeated these one to another. They reproached themselves for their misapprehension of the Saviour. Like a procession, scene after scene of His wonderful life passed before them. As they meditated upon His pure, holy life they felt that no toil would be too hard, no sacrifice too great, if only they could bear witness in their lives to the loveliness of Christ's character. Oh, if they could but have the past three years to live over, they thought, how differently they would act! If they could only see the Master again, how earnestly they would strive to show Him how deeply they loved Him, and how sincerely they sorrowed for having ever grieved Him by a word or an act of unbelief! But they were comforted by the thought that they were forgiven. And they determined that, so far as possible, they would atone for their unbelief by bravely confessing Him before the world. (The Acts of the Apostles, p. 36)"
        },
        prayerFocus: "Pray for nothing to stand in the way of how you value and appreciate your family, friends, and church family.",
        familyCircle: "Family/Friend Circle",
        connectActivity: "With your family/friends, form a circle with your backs toward each other. Ask, \"In this circle, what attitudes do the most to draw us toward each other?\" Take one answer from each person in the circle. When they answer, invite them to turn facing the circle—until all are facing each other.",
        prayerForHolySpirit: {
          title: "Prayer for the Holy Spirit",
          content: ""
        },
        exploreWord2: {
          points: [
            "Read Philippians 2:5-8. What does it mean to have the mind and attitude of Christ? How should this affect the way we treat each other in our family and friendship circle?"
          ]
        },
        insights2: {
          author: "Ellen White",
          content: "These days of preparation were days of deep heart searching. The disciples felt their spiritual need and cried to the Lord for the holy unction that was to fit them for the work of soul saving. They did not ask for a blessing for themselves merely. They were weighted with the burden of the salvation of souls. They realized that the gospel was to be carried to the world, and they claimed the power that Christ had promised. (The Acts of the Apostles, p. 37)"
        },
        prayerFocus2: "Pray for the mind and attitude of Jesus Christ. Pray to have the humility of Jesus in interacting with each person in your circle of family and friends.",
        churchFamily: {
          title: "Church Family",
          welcome: {
            title: "Welcome",
            content: ""
          },
          worshipInPrayer: {
            title: "Worship in Prayer",
            leaderInstructions: "LEADER TO EVERYONE: Sit with your small groups. Our prayer team will invite your small group to pray through the Word of God together. After praying for a few minutes, you will hear the prayer team begin to sing one stanza of a song. When you do, please transition from prayer to song.",
            praise: {
              intro: "Thanks:",
              points: [
                "(SMALL GROUPS) Read Matthew 11:28, 29. Pray prayers of thanksgiving for the gentle and humble heart of Jesus.",
                "(EVERYONE) Sing a song of thanksgiving."
              ]
            },
            singPraise: "",
            repent: {
              points: [
                "(SMALL GROUPS) Read Matthew 11:29, which says that Jesus is humble in heart. Pray for the humility of Jesus to confront pride in your heart. Confess your pride and ask for the heart of Jesus.",
                "(EVERYONE) Sing a song of repentance."
              ]
            },
            ask: {
              points: [
                "(SMALL GROUPS) Read Matthew 11:30, where Jesus testifies that His yoke is easy and light. It is the power of the Holy Spirit that makes Jesus' yoke light for each one of us. Ask for the Holy Spirit to bear His Word and give His rest to each person.",
                "(EVERYONE) Sing a song of the Holy Spirit."
              ]
            },
            testify: {
              title: "Testify",
              content: "(SMALL GROUPS)\nForm groups of two or three within your small groups. Ask and answer: \"What did God help you do with yesterday's 24-Hour Challenge?\"\n\n(Yesterday's 24-Hour Challenge: Ask God, \"What do You need to do in my relationship with Jesus so that I am ready to meet Him in person when He comes?\" Open your heart to whatever God wants to do in you. If He impresses you to do something, take that step in your relationship with Him. Read Acts 1:12-14 in preparation for tomorrow.)"
            },
            connectActivity: {
              title: "Connect Activity",
              content: "LEADER TO EVERYONE: Stand in a circle with your small groups. Ask each person in the group to share the best illustration they can think of for the word \"UNITY.\""
            },
            worshipInWord: {
              points: [
                "Read Acts 1:12-14. Which people listed in the upper room could have caused doubts and concern? Why?",
                "Read John 17:20-23. What was Jesus asking God the Father to do for all of His followers?",
                "Read Ephesians 4:30-32. To what degree should we forgive each other?"
              ]
            },
            insights: {
              author: "Ellen White",
              content: "The disciples prayed with intense earnestness for a fitness to meet men and in their daily intercourse to speak words that would lead sinners to Christ. Putting away all differences, all desire for the supremacy, they came close together in Christian fellowship. (The Acts of the Apostles, p. 37)"
            },
            prayerFocus: {
              paragraphs: [
                "LEADER TO EVERYONE: With your small group, pray for the humility of Jesus in how we view and treat each other."
              ]
            },
            appeal: "LEADER TO EVERYONE: Who here tonight needs the heart of Jesus in order to forgive and find complete unity with everyone in this church? I invite you to come forward as we pray for God to work miracles in our hearts."
          }
        },
        challenge24Hour: {
          title: "24-Hour Challenge",
          content: "Ask God which person in your life most needs your love, kindness, respect, or forgiveness. Follow the Holy Spirit's lead in reaching out to that person. Read Acts 1:4, 5 in preparation for tomorrow."
        }
      }
    },
    {
      day: 5,
      title: "Repent and be Saturated with the Holy Spirit",
      scripture: "Acts 1:4, 5; 2:1–4; 2:37–39; 3:19",
      sections: {
        timeAlone: "Time Alone with God",
        prayer: "",
        exploreWord: {
          points: [
            "Read Acts 1:4, 5. What did Jesus promise His disciples if they would wait for it?",
            "Read Luke 11:11–13. How much does God want you to have the Holy Spirit?"
          ]
        },
        insights: {
          author: "Ellen White",
          content: "So mightily can God work when men give themselves up to the control of His Spirit. The promise of the Holy Spirit is not limited to any age or to any race. Christ declared that the divine influence of His Spirit was to be with His followers unto the end. From the Day of Pentecost to the present time, the Comforter has been sent to all who have yielded themselves fully to the Lord and to His service. To all who have accepted Christ as a personal Saviour, the Holy Spirit has come as a counselor, sanctifier, guide, and witness. The more closely believers have walked with God, the more clearly and powerfully have they testified of their Redeemer's love and of His saving grace. The men and women who through the long centuries of persecution and trial enjoyed a large measure of the presence of the Spirit in their lives, have stood as signs and wonders in the world. Before angels and men they have revealed the transforming power of redeeming love. (The Acts of the Apostles, p. 49)"
        },
        prayerFocus: "Pray for God to give you the gift of the Holy Spirit beyond what you have ever received.",
        familyCircle: "Family/Friend Circle",
        connectActivity: "Ask each person to describe a memorable gift they received from a family member or friend and why it was special to them. What do you think God wants to give you?",
        prayerForHolySpirit: {
          title: "Prayer for the Holy Spirit",
          content: ""
        },
        exploreWord2: {
          points: [
            "Read Luke 11:13 and Matthew 7:7, 8. What does Jesus invite us to do?"
          ]
        },
        insights2: {
          author: "Ellen White",
          content: "The lapse of time has wrought no change in Christ's parting promise to send the Holy Spirit as His representative. It is not because of any restriction on the part of God that the riches of His grace do not flow earthward to men. If the fulfillment of the promise is not seen as it might be, it is because the promise is not appreciated as it should be. If all were willing, all would be filled with the Spirit. Wherever the need of the Holy Spirit is a matter little thought of, there is seen spiritual drought, spiritual darkness, spiritual declension and death. Whenever minor matters occupy the attention, the divine power which is necessary for the growth and prosperity of the church, and which would bring all other blessings in its train, is lacking, though offered in infinite plenitude. (The Acts of the Apostles, p. 50)"
        },
        prayerFocus2: "Pray together for God to send the Gift of the Holy Spirit to each family member and friend in your circle.",
        churchFamily: {
          title: "Church Family",
          welcome: {
            title: "Welcome",
            content: ""
          },
          worshipInPrayer: {
            title: "Worship in Prayer",
            leaderInstructions: "LEADER TO EVERYONE: Sit with your small groups. Our prayer team will invite your small group to pray through the Word of God together. After praying for a few minutes, you will hear the prayer team begin to sing one stanza of a song. When you do, please transition from prayer to song.",
            praise: {
              intro: "Thanks:",
              points: [
                "(SMALL GROUPS) Read James 1:17. Give God prayers of thanksgiving for being the Giver of all good gifts. Thank God for the gifts that fill your heart with gratitude!",
                "(EVERYONE) Sing a song of thanksgiving."
              ]
            },
            singPraise: "",
            repent: {
              points: [
                "(SMALL GROUPS) Read James 1:21. Ask God to give you the humility and power to turn from all wickedness.",
                "(EVERYONE) Sing a song of repentance."
              ]
            },
            ask: {
              points: [
                "(SMALL GROUPS) Read Luke 11:13 and James 1:22. Ask God to pour out His Spirit on His Word and on our lives. Ask for a heart of obedience to follow Him.",
                "(EVERYONE) Sing a song of the Holy Spirit."
              ]
            },
            testify: {
              title: "Testify",
              content: "(SMALL GROUPS)\nForm groups of two or three within your small groups. Ask and answer: \"What did God help you do with yesterday's 24-Hour Challenge?\"\n\n(Yesterday's 24-Hour Challenge: Ask God which person in your life most needs your love, kindness, respect, or forgiveness. Follow the Holy Spirit's lead in reaching out to that person. Read Acts 1:4, 5 in preparation for tomorrow.)"
            },
            connectActivity: {
              title: "Connect Activity",
              content: "LEADER TO EVERYONE: In your small groups, have each person briefly describe a time that they saw something become completely \"saturated\" by something else. Today we will pray to become completely saturated by the Holy Spirit."
            },
            worshipInWord: {
              points: [
                "Read Acts 1:4, 5. What word does Jesus use to promise the coming of the Holy Spirit?",
                "Read Acts 2:1–4. What words are used in this passage to describe the outpouring of the Holy Spirit at Pentecost?",
                "Read Acts 2:37–39. What is essential in order to have the fullness of the Holy Spirit?"
              ]
            },
            insights: {
              author: "Ellen White",
              content: "Since this is the means by which we are to receive power, why do we not hunger and thirst for the gift of the Spirit? Why do we not talk of it, pray for it, and preach concerning it? The Lord is more willing to give the Holy Spirit to those who serve Him than parents are to give good gifts to their children. For the daily baptism of the Spirit every worker should offer his petition to God. Companies of Christian workers should gather to ask for special help, for heavenly wisdom, that they may know how to plan and execute wisely. Especially should they pray that God will baptize His chosen ambassadors in mission fields with a rich measure of His Spirit. The presence of the Spirit with God's workers will give the proclamation of truth a power that not all the honor or glory of the world could give. (The Acts of the Apostles, p. 50, 51)"
            },
            prayerFocus: {
              paragraphs: [
                "LEADER TO EVERYONE: Pray in twos or threes for the Holy Spirit to empower us to repent fully of anything that compromises our connection to God."
              ]
            },
            appeal: "LEADER TO EVERYONE: Who here tonight longs to be completely saturated by the Holy Spirit? I invite you to come and join me as we humble ourselves and pray for the full baptism of the Holy Spirit."
          }
        },
        challenge24Hour: {
          title: "24-Hour Challenge",
          content: "LEADER TO EVERYONE: Pray daily to receive the fresh baptism of the Holy Spirit. If possible, go to your knees today and cry out to God for this precious Gift! Repent of anything that the Holy Spirit convicts you to leave behind. Read Acts 2:14 and 4:1–31 in preparation for tomorrow."
        }
      }
    },
    {
      day: 6,
      title: "Boldly Stand for Christ and Follow Him Fully",
      scripture: "Acts 2:14; 4:1–31",
      sections: {
        timeAlone: "Time Alone with God",
        prayer: "",
        exploreWord: {
          points: [
            "Read Acts 1:13; 2:1–5, 11. Was Peter in the upper room? What did the Holy Spirit do through him and the others in the room at Pentecost?"
          ]
        },
        insights: {
          author: "Ellen White",
          content: "The scene is one full of interest. Behold the people coming from all directions to hear the disciples witness to the truth as it is in Jesus. They press in, crowding the temple. Priests and rulers are there, the dark scowl of malignity still on their faces, their hearts still filled with abiding hatred against Christ, their hands uncleansed from the blood shed when they crucified the world's Redeemer. They had thought to find the apostles cowed with fear under the strong hand of oppression and murder, but they find them lifted above all fear and filled with the Spirit, proclaiming with power the divinity of Jesus of Nazareth. They hear them declaring with boldness that the One so recently humiliated, derided, smitten by cruel hands, and crucified, is the Prince of life, now exalted to the right hand of God. (The Acts of the Apostles, p. 42)"
        },
        prayerFocus: "Pray for holy boldness to be who the Holy Spirit has called you to be!",
        familyCircle: "Family/Friend Circle",
        connectActivity: "Ask your family/friend group, \"When and where do you feel the most confident to speak?\" Give everyone a chance to share. Today we will explore Holy Spirit-led confidence.",
        prayerForHolySpirit: {
          title: "Prayer for the Holy Spirit",
          content: ""
        },
        exploreWord2: {
          points: [
            "Read Acts 2:14. Considering that Peter had publicly declared he did not know Jesus about seven weeks before Pentecost, what surprising steps did Peter take when filled with the Holy Spirit?"
          ]
        },
        insights2: {
          author: "Ellen White",
          content: "They could speak the name of Jesus with assurance; for was He not their Friend and Elder Brother? Brought into close communion with Christ, they sat with Him in heavenly places. With what burning language they clothed their ideas as they bore witness for Him! Their hearts were surcharged with a benevolence so full, so deep, so far-reaching, that it impelled them to go to the ends of the earth, testifying, God forbid that we should glory, save in the cross of our Lord Jesus Christ. As they went forth proclaiming the completeness of Christ, the Risen Saviour, their words moved hearts, and men and women were won to the gospel. Multitudes who had reviled the Saviour's name and despised His power, now confessed themselves disciples of the Crucified. Not in their own power did the apostles do this work. Their sufficiency was of God alone. Conscious of their weakness, they went forth filled with zeal to extend the triumphs of the cross. The Spirit animated them and spoke through them. The peace of Christ shone from their faces. They had consecrated their lives to Him for service, and their very features bore evidence to the surrender they had made. (The Acts of the Apostles, p. 46)"
        },
        prayerFocus2: "Pray for the Holy Spirit to free each person in your family and friendship circle to be able to share the good news of Jesus with anyone.",
        churchFamily: {
          title: "Church Family",
          welcome: {
            title: "Welcome",
            content: ""
          },
          worshipInPrayer: {
            title: "Worship in Prayer",
            leaderInstructions: "LEADER TO EVERYONE: Sit with your small groups. Our prayer team will invite your small group to pray through the Word of God together. After praying for a few minutes, you will hear the prayer team begin to sing one stanza of a song. When you do, please transition from prayer to song.",
            praise: {
              intro: "Praise:",
              points: [
                "(SMALL GROUPS) Revelation 1 is filled with many names for Jesus. Praise Jesus for one of His names found in this chapter.",
                "(EVERYONE) Sing a song of praise."
              ]
            },
            singPraise: "",
            confess: {
              points: [
                "(SMALL GROUPS) Read Revelation 1:5 (last part). Invite group members to take private time for confession. Find your forgiveness in Jesus, the One \"who loves us and released us from our sins by His blood.\"",
                "(EVERYONE) Sing a song of confession."
              ]
            },
            ask: {
              points: [
                "(SMALL GROUPS) Ask God the Father in the name of Jesus, who is \"alive forevermore\" (Rev. 1:18), to send the Holy Spirit to bless His Word.",
                "(EVERYONE) Sing a song of the Holy Spirit."
              ]
            },
            testify: {
              title: "Testify",
              content: "(SMALL GROUPS)\nForm groups of two or three within your small groups. Ask and answer: \"What did God help you do with yesterday's 24-Hour Challenge?\"\n\n(Yesterday's 24-Hour Challenge: Pray daily to receive the fresh baptism of the Holy Spirit. If possible, go to your knees today and cry out to God for this precious Gift! Repent of anything that the Holy Spirit convicts you to leave behind. Read Acts 2:14 and 4:1–31 in preparation for tomorrow.)"
            },
            connectActivity: {
              title: "Connect Activity",
              content: "LEADER TO EVERYONE: Would you stand up by yourself in a room full of people IF—\n(stand if the statement is YES for you)\n• everyone standing would be given a free airline ticket to anywhere in the world\n• the first one to stand would be given $1,000\n• the first one to stand would be given three minutes to say anything to everyone in the room\n\nToday let's explore what the Word says about risking all to stand up for Jesus Christ."
            },
            worshipInWord: {
              points: [
                "Read Acts 4:1–13. What are two reasons Peter was so fearless for Christ? (Notice Acts 4:8, 13.)",
                "Read Acts 4:21–31. What did the believers pray for?"
              ]
            },
            insights: {
              author: "Ellen White",
              content: "Those present who remembered the part that Peter had acted at the trial of his Master, flattered themselves that he could now be intimidated by the threat of imprisonment and death. But the Peter who denied Christ in the hour of His greatest need, and the Peter who stood boldly forth before the Sanhedrin to answer for his faith, were two different men. Since his fall he had been converted. He was filled with the Holy Spirit, and through its power he was resolved to remove the stain of his apostasy by honoring the name he had once disowned. Hitherto he had been known as a rash, impulsive, self-confident man, often making serious mistakes in judgment. But the Peter who now spoke was a sober, self-controlled, humble man. Filled with faith and resolution, yet meek and self-distrustful, he was filled with the Holy Spirit, and through this power he was resolved to remove the stain of his apostasy by honoring the name he had once disowned. (The Acts of the Apostles, pp. 62, 63)"
            },
            prayerFocus: {
              paragraphs: [
                "LEADER TO EVERYONE: With your small group, pray for the Holy Spirit to help each person in your group to speak the Word of God with holy boldness and the great love of God."
              ]
            },
            appeal: "LEADER TO EVERYONE: Who here tonight is convicted that fear stands in the way of sharing the good news of Jesus with family, friends, classmates, neighbors, work associates, or strangers? Come and join me in praying for the holy boldness of the Holy Spirit to share Jesus anywhere, anytime, at any cost."
          }
        },
        challenge24Hour: {
          title: "24-Hour Challenge",
          content: "LEADER TO EVERYONE: Ask God for the courage of Christ to share with others what He is doing in your life. Pray. Ask God to lead you by the Holy Spirit to someone who needs to hear your own story of what Jesus is doing in your life. Share Jesus with that person! In preparation for tomorrow, read Acts 2:17, 18; 4:24–31."
        }
      }
    },
    {
      day: 7,
      title: "Disciple Children and All Generations to Speak for Jesus",
      scripture: "Acts 2:17, 18",
      sections: {
        timeAlone: "Time Alone with God",
        prayer: "",
        exploreWord: {
          points: [
            "Read Joel 2:28, 29. What was prophesied about the outpouring of the Holy Spirit in this passage?"
          ]
        },
        insights: {
          author: "Ellen White",
          content: "God's purposes for the children growing up beside our hearths is wider, deeper, higher, than our restricted vision has comprehended. From the humblest lot those whom He has seen faithful have in time past been called to witness for Him in the world's highest places. And many a lad of today, growing up as did Daniel in his Judean home, studying God's Word and His works, and learning the lessons of faithful service, will yet stand in legislative assemblies, in halls of justice, or in royal courts as a witness for the King of kings. Multitudes will be called to a wider ministry. The whole world is opening to the gospel. ... From every quarter of the world comes the cry, \"Come over, ... and help us.\" ... It rests with us who have received the knowledge, with our children to whom we may impart it, to answer their cry. To every household and every school, to every parent, teacher, and child upon whom has shone the light of the gospel, comes at this crisis the question put to Esther the queen at that momentous crisis in Israel's history, \"Who knoweth whether thou art come to the kingdom for such a time as this?\" (The Adventist Home, p. 484)"
        },
        prayerFocus: "Pray for God to make your life a fulfillment of this ancient prophecy.",
        familyCircle: "Family/Friend Circle",
        connectActivity: "Look around at your circle of family/friends. Have each person name a hobby or skill that they would like to learn from someone in the circle. Just as we pass on talents to our family and friends, we can also pass on faith, courage, and a missionary spirit.",
        prayerForHolySpirit: {
          title: "Prayer for the Holy Spirit",
          content: ""
        },
        exploreWord2: {
          points: [
            "Read Acts 2:17, 18 and Malachi 4:5, 6. How does the message in Malachi prepare the hearts of families to be part of the last-day prophecy described in Acts 2:17, 18?"
          ]
        },
        insights2: {
          author: "Ellen White",
          content: "Parents should in a special sense regard themselves as agents of God to instruct their children, as did Abraham, to keep the way of the Lord. They need to search the Scriptures diligently, to know what is the way of the Lord. What doth the Lord thy God require of thee, but ... to walk in all his ways. [Micah 6:8.] In order to be teachers, parents must be learners, gathering light constantly from the oracles of God and by precept and example bringing this precious light into the education of their children.\n\nFrom the light that God has given me, I know that the husband and the wife are to be in the home minister, physician, nurse, and teacher, binding their children to themselves and to God, training them to avoid every habit that will in any way militate against God's work in the body, and teaching them to care for every part of the living organism. (The Adventist Home, p. 184)"
        },
        prayerFocus2: "Ask God to fill you with extra love and turn your heart back toward any family member with whom you need healing.",
        churchFamily: {
          title: "Church Family",
          welcome: {
            title: "Welcome",
            content: ""
          },
          worshipInPrayer: {
            title: "Worship in Prayer",
            leaderInstructions: "LEADER TO EVERYONE: Sit with your small groups. Our prayer team will invite your small group to pray through the Word of God together. After praying for a few minutes, you will hear the prayer team begin to sing one stanza of a song. When you do, please transition from prayer to song.",
            praise: {
              intro: "Praise:",
              points: [
                "(SMALL GROUPS) Read Joel 2:1. Praise God for Jesus' second coming, in this verse called \"the day of the Lord.\" Jesus is coming again!",
                "(EVERYONE) Sing a song of praise."
              ]
            },
            singPraise: "",
            repent: {
              points: [
                "(SMALL GROUPS) Read Joel 2:12, 13. Plead with God to turn your heart fully back to Him.",
                "(EVERYONE) Sing a song of repentance."
              ]
            },
            ask: {
              points: [
                "(SMALL GROUPS) Read Joel 2:15–17. Ask God to send the Holy Spirit to gather all generations to His Son Jesus Christ while there is still time.",
                "(EVERYONE) Sing a song of the Holy Spirit."
              ]
            },
            testify: {
              title: "Testify",
              content: "(SMALL GROUPS)\nForm groups of two or three within your small groups. Ask and answer: \"What did God help you do with yesterday's 24-Hour Challenge?\"\n\n(Yesterday's 24-Hour Challenge: Ask God for the courage of Christ to share with others what He is doing in your life. Pray. Ask God to lead you by the Holy Spirit to someone who needs to hear your own story of what Jesus is doing in your life. Share Jesus with that person! In preparation for tomorrow, read Acts 2:17, 18; 4:24–31.)"
            },
            connectActivity: {
              title: "Connect Activity",
              content: "LEADER TO EVERYONE: Team up in groups of two or three. Tell your partner about someone who mentored you to trust, follow, and share Jesus when you were a child or youth. How can we be that kind of mentor to someone else?"
            },
            worshipInWord: {
              points: [
                "Read Acts 2:17, 18. When is this prophecy to be fulfilled? What will each generation be doing as they are filled with the Holy Spirit?",
                "Read Deuteronomy 6:4–7. How does God's plan in this passage prepare children and youth for doing their part in the Acts 2:17, 18 prophecy about the last days?"
              ]
            },
            insights: {
              author: "Ellen White",
              content: "In His wisdom the Lord has decreed that the family shall be the greatest of all educational agencies. It is in the home that the education of the child is to begin. Here is his first school. Here, with his parents as instructors, he is to learn the lessons that are to guide him throughout life—lessons of respect, obedience, reverence, self-control. The educational influences of the home are a decided power for good or for evil. They are in many respects silent and gradual, but if exerted on the right side, they become a far-reaching power for truth and righteousness. If the child is not instructed aright here, Satan will educate him through agencies of his choosing. How important, then, is the school in the home! Look upon the family circle as a training school, where you are preparing your children for the performance of their duties at home, in society, and in the church. (The Adventist Home, p. 182)"
            },
            prayerFocus: {
              paragraphs: [
                "LEADER TO EVERYONE: Pray together in your small groups for:",
                "1. Parents to intentionally mentor the children and youth in their homes to trust, follow, and share Jesus.",
                "2. Young and old to partner in sharing Jesus in their community and around the world."
              ]
            },
            appeal: "LEADER TO EVERYONE: Who here tonight is under conviction that they should invest their time and energy in mentoring young people to trust, follow, and share Jesus with Holy Spirit power? Please come and join me for prayer."
          }
        },
        challenge24Hour: {
          title: "24-Hour Challenge",
          content: "LEADER TO EVERYONE: Ask God how to best affirm and encourage the faith journey of your own children or those in your family/friendship circle. Before tomorrow's meeting, act immediately on the idea God gives you for reaching out to one of these children. Read Acts 2:41-47 in preparation for tomorrow."
        }
      }
    },
    {
      day: 8,
      title: "Love Our Family of Faith as Jesus Does",
      scripture: "Acts 2:41-47",
      sections: {
        timeAlone: "Time Alone with God",
        prayer: "",
        exploreWord: {
          points: [
            "Read Acts 2:41. How would this huge addition to the early church have challenged the love of the early believers?"
          ]
        },
        insights: {
          author: "Ellen White",
          content: "When the grace of Christ is expressed in the words and works of the believers, light will shine forth to those who are in darkness; for while the lips are speaking the praise of God, the hand will be stretched out in benevolence to save the perishing. Men will be won. The day of Pentecost brought thousands of converts. The Spirit of God descended upon the disciples, no man said that aught that he possessed was his own. All they owned was held for the advancement of the gospel message. When the Spirit of God actuates believers today, they give back to God of His own with the same liberality, a wide and far-reaching work will be accomplished. (Manuscript 95, 1907, par. 17)\n\nThe first angel's message of Revelation 14, announcing the hour of God's judgment and calling upon men to fear and worship Him, was designed to separate the professed people of God from the corrupting influences of the world and to arouse them to see their true condition of worldliness and backsliding. In this message, God has sent to the church a warning, which, had it been accepted, would have corrected the evils that were shutting them away from Him. Had they received the message from heaven, humbling their hearts before the Lord and seeking in sincerity a preparation to stand in His presence, the Spirit and power of God would have been manifested among them. The church would again have reached that blessed state of unity, faith, and love which existed in apostolic days, when \"the believers were of one heart and of one soul,\" and \"spake the word of God with boldness,\" when \"the Lord added to the church daily such as should be saved.\" Acts 4:32, 31; 2:47. (The Great Controversy, p. 379)"
        },
        prayerFocus: "Ask God to fill your heart with the love you need to care for people He is calling into this last-day prophetic movement.",
        familyCircle: "Family/Friend Circle",
        connectActivity: "Take turns thinking of one thing that someone in your family/friend circle has done that showed you in a practical way how much you are loved. Act it out and see if your family/friends can guess what it is.",
        prayerForHolySpirit: {
          title: "Prayer for the Holy Spirit",
          content: ""
        },
        exploreWord2: {
          points: [
            "Read Acts 2:42–44. How did the Holy Spirit transform the way the early church loved one another?"
          ]
        },
        insights2: {
          author: "Ellen White",
          content: "The believers were to go forward in willing obedience to the new commandment: \"As I have loved you, that ye also love one another.\" John 13:34. So closely were they to be united to Christ that they would be enabled to fulfill His requirements. The power of a Saviour who could justify them by His righteousness was to be magnified. (Testimonies for the Church, vol. 8, p. 241)"
        },
        prayerFocus2: "Pray for the Holy Spirit to help each person in your family/friendship circle to love each other in word and in deed.",
        churchFamily: {
          title: "Church Family",
          welcome: {
            title: "Welcome",
            content: ""
          },
          worshipInPrayer: {
            title: "Worship in Prayer",
            leaderInstructions: "LEADER TO EVERYONE: Sit with your small groups. Our prayer team will invite your small group to pray through the Word of God together. After praying for a few minutes, you will hear the prayer team begin to sing one stanza of a song. When you do, please transition from prayer to song.",
            praise: {
              intro: "Thanks:",
              points: [
                "(SMALL GROUPS) Read 1 John 4:9, 10. Thank God for revealing His love by sending us Jesus so we could find life in Him!",
                "(EVERYONE) Sing a song of thanksgiving."
              ]
            },
            singPraise: "",
            confess: {
              points: [
                "(SMALL GROUPS) Read 1 John 4:11. Confess that we have not loved each other as God has called us to do.",
                "(EVERYONE) Sing a song of confession."
              ]
            },
            ask: {
              points: [
                "(SMALL GROUPS) Read 1 John 4:19. Ask God to help you love others in your church by the power of the Holy Spirit.",
                "(EVERYONE) Sing a song of the Holy Spirit."
              ]
            },
            testify: {
              title: "Testify",
              content: "(SMALL GROUPS)\nForm groups of two or three within your small groups. Ask and answer: \"What did God help you do with yesterday's 24-Hour Challenge?\"\n\n(Yesterday's 24-Hour Challenge: Ask God how to best affirm and encourage the faith journey of your own children or those in your family/friendship circle. Before tomorrow's meeting, act immediately on the idea God gives you for reaching out to one of these children. Read Acts 2:41-47 in preparation for tomorrow.)"
            },
            connectActivity: {
              title: "Connect Activity",
              content: "LEADER TO EVERYONE: Team up in twos or threes. Tell your partner about a meaningful time that a church member did something to care for you or someone else in the congregation."
            },
            worshipInWord: {
              points: [
                "Read Acts 2:41–45. In what ways did the first-century believers love each other sacrificially?"
              ]
            },
            insights: {
              author: "Ellen White",
              content: "After the descent of the Holy Spirit the disciples went forth to proclaim a risen Saviour, their one desire the salvation of souls. They rejoiced in the sweetness of communion with saints. They were tender, thoughtful, self-denying, willing to make any sacrifice for the truth's sake. In their daily association with one another they revealed the love that Christ had commanded them to reveal. By unselfish words and deeds they strove to kindle this love in other hearts. (Testimonies for the Church, vol. 8, p. 241)"
            },
            prayerFocus: {
              paragraphs: [
                "LEADER TO EVERYONE: With your small group, pray that the Holy Spirit will confront our careless attitudes toward those in our church family who are needy."
              ]
            },
            appeal: "LEADER TO EVERYONE: Who here tonight is willing to ask the Holy Spirit to open your heart to love your church family as you have never loved them before? To care for your family of faith as you have never cared for them before? If this is your conviction, please come and join me in prayer."
          }
        },
        challenge24Hour: {
          title: "24-Hour Challenge",
          content: "LEADER TO EVERYONE: Ask God to show you one thing that He would love for you to do to meet a need for someone in your church family. Sacrifice to do that act of love before tomorrow's meeting. Read Acts 3:1–10 in preparation for tomorrow."
        }
      }
    },
    {
      day: 9,
      title: "See and Care for the Forgotten",
      scripture: "Acts 3: 1-10",
      sections: {
        timeAlone: "Time Alone with God",
        prayer: "",
        exploreWord: {
          points: [
            "Read Matthew 25:31–46. Who does Jesus challenge us to care for? How is Jesus personally impacted by the way we care for these forgotten people?"
          ]
        },
        insights: {
          author: "Ellen White",
          content: "Every kind act done to them in the name of Jesus, is accepted by Him as if done to Himself, for He identifies His interest with that of suffering humanity, and He has entrusted to His church the grand work of ministering to Jesus by helping and blessing the needy and suffering. On all who shall minister to them with willing hearts, the blessing of the Lord will rest. (Counsels on Stewardship, p. 164)"
        },
        prayerFocus: "Pray for eyes to see people in need as if they were Jesus Himself—and to care for them as if they were Jesus.",
        familyCircle: "Family/Friend Circle",
        connectActivity: "Invite each person in your family/friend circle to tell about someone in the local community who is needy in some way. Why do we not all notice the same needy people?",
        prayerForHolySpirit: {
          title: "Prayer for the Holy Spirit",
          content: ""
        },
        exploreWord2: {
          points: [
            "Read Acts 3:1–4. Peter and John had come to the temple many times. Never before is it mentioned that they stopped by someone in need. What made them SEE a person in need this time? (See Acts 2:4, first part.)"
          ]
        },
        insights2: {
          author: "Ellen White",
          content: "Christ's method alone will give true success in reaching the people. The Saviour mingled with men as one who desired their good. He showed His sympathy for them, ministered to their needs, and won their confidence. Then He bade them, \"Follow Me.\" (The Ministry of Healing, p. 143)"
        },
        prayerFocus2: "Pray for Jesus' heart for forgotten people in need.",
        churchFamily: {
          title: "Church Family",
          welcome: {
            title: "Welcome",
            content: ""
          },
          worshipInPrayer: {
            title: "Worship in Prayer",
            leaderInstructions: "LEADER TO EVERYONE: Sit with your small groups. Our prayer team will invite your small group to pray through the Word of God together. After praying for a few minutes, you will hear the prayer team begin to sing one stanza of a song. When you do, please transition from prayer to song.",
            praise: {
              intro: "Thanks:",
              points: [
                "(SMALL GROUPS) Read Matthew 9:35. Thank God for Jesus' personal ministry with people, not just programs.",
                "(EVERYONE) Sing a song of thanksgiving."
              ]
            },
            singPraise: "",
            repent: {
              points: [
                "(SMALL GROUPS) Read Matthew 9:36. Confess our lack of love for people. Ask God to forgive us for not having the compassion of Jesus for people in need.",
                "(EVERYONE) Sing a song of repentance."
              ]
            },
            ask: {
              points: [
                "(SMALL GROUPS) Read Matthew 9:37, 38. Ask God to throw you out into His harvest to care for people in need.",
                "(SMALL GROUPS) Sing a song of the Holy Spirit."
              ]
            },
            testify: {
              title: "Testify",
              content: "(SMALL GROUPS)\nForm groups of two or three within your small groups. Ask and answer: \"What did God help you do with yesterday's 24-Hour Challenge?\"\n\n(Yesterday's 24-Hour Challenge: Ask God to show you one thing that He would love for you to do to meet a need for someone in your church family. Sacrifice to do that act of love before tomorrow's meeting. Read Acts 3:1–10 in preparation for tomorrow.)"
            },
            connectActivity: {
              title: "Connect Activity",
              content: "LEADER TO EVERYONE: Team up in twos or threes. Tell your partner about a time when a stranger had compassion for your need and helped you. How did that impact your life at that time? Pray together for the Holy Spirit to bless the Word."
            },
            worshipInWord: {
              points: [
                "Read Acts 3:1–10. How did \"seeing\" the cripple lead to Peter and John caring for him?"
              ]
            },
            insights: {
              author: "Ellen White",
              content: "There is need of coming close to the people by personal effort. If less time were given to sermonizing, and more time were spent in personal ministry, greater results would be seen. The poor are to be relieved, the sick cared for, the sorrowing and the bereaved comforted, the ignorant instructed, the inexperienced counseled. We are to weep with those that weep, and rejoice with those that rejoice. Accompanied by the power of persuasion, the power of prayer, the power of the love of God, this work will not, cannot, be without fruit. (The Ministry of Healing, pp. 143, 144)"
            },
            prayerFocus: {
              paragraphs: [
                "LEADER TO EVERYONE: In your small group, pray to see people as Jesus sees them. Pray to have your heart moved by compassion when you see people with unmet needs."
              ]
            },
            appeal: "LEADER TO EVERYONE: Who here tonight needs the heart of Jesus for the forgotten in your community? Come and join me in praying for Jesus' compassion for those in need."
          }
        },
        challenge24Hour: {
          title: "24-Hour Challenge",
          content: "LEADER TO EVERYONE: Ask God to show you someone who is forgotten in your community. Ask Him what that forgotten person needs from you and from the Lord Jesus. Go minister to that person in Jesus' name before tomorrow's meeting. Read Acts 4:32-37 in preparation for tomorrow."
        }
      }
    },
    {
      day: 10,
      title: "Practice Radical Generosity",
      scripture: "Acts 4: 32-37",
      sections: {
        timeAlone: "Time Alone with God",
        prayer: "",
        exploreWord: {
          points: [
            "Read Acts 4:32. How would you describe the believers in the book of Acts?"
          ]
        },
        insights: {
          author: "Ellen White",
          content: "This liberality on the part of the believers was the result of the outpouring of the Spirit. The converts to the gospel were \"of one heart and of one soul.\" One common interest controlled them—the success of the mission entrusted to them; and covetousness had no place in their lives. Their love for their brethren and the cause they had espoused, was greater than their love of money and possessions. Their works testified that they accounted the souls of men of higher value than earthly wealth. (The Acts of the Apostles, pp. 70, 71)"
        },
        prayerFocus: "Ask God to give you a generous heart and a desire for true unity with fellow believers.",
        familyCircle: "Family/Friend Circle",
        connectActivity: "Gather everyone in a circle. Take turns briefly acting out a sacrificial gift that someone gave you. Pray for the Holy Spirit to bless His Word.",
        prayerForHolySpirit: {
          title: "Prayer for the Holy Spirit",
          content: ""
        },
        exploreWord2: {
          points: [
            "Read Acts 4:32, 33. What is the connection between great generosity and great power from the Holy Spirit?"
          ]
        },
        insights2: {
          author: "Ellen White",
          content: "Of the apostolic church, in those bright days when the glory of the risen Christ shone upon them, it is written that no man said \"that aught of the things which he possessed was his own.\" \"Neither was there any among them that lacked.\" \"And with great power gave the apostles witness of the resurrection of the Lord Jesus: and great grace was upon them all.\" \"And they, continuing daily with one accord in the temple, and breaking bread from house to house, did eat their meat with gladness and singleness of heart, praising God, and having favor with all the people. And the Lord added to the church daily such as should be saved.\" Acts 4:32, 34, 33; 2:46, 47.\n\nSearch heaven and earth, and there is no truth revealed more powerful than that which is made manifest in works of mercy to those who need our sympathy and aid. This is the truth as it is in Jesus. When those who profess the name of Christ shall practice the principles of the golden rule, the same power will attend the gospel as in apostolic times. (Thoughts from the Mount of Blessing, p. 137)"
        },
        prayerFocus2: "Pray for the Holy Spirit to fill each family member and friend with the joy of Jesus in giving sacrificially to advance His mission to the world.",
        churchFamily: {
          title: "Church Family",
          welcome: {
            title: "Welcome",
            content: ""
          },
          worshipInPrayer: {
            title: "Worship in Prayer",
            leaderInstructions: "LEADER TO EVERYONE: Sit with your small groups. Our prayer team will invite your small group to pray through the Word of God together. After praying for a few minutes, you will hear the prayer team begin to sing one stanza of a song. When you do, please transition from prayer to song.",
            praise: {
              intro: "Tell:",
              points: [
                "(SMALL GROUPS) Read Psalm 78:4. Share with your group about the precious things you have seen God do in your life during the 10 Days of Prayer.",
                "(EVERYONE) Sing a song of gratitude for blessings."
              ]
            },
            singPraise: "",
            repent: {
              points: [
                "(SMALL GROUPS) Read Psalm 78:5–7, 11. Confess in prayer that we have forgotten how much God has done for us. Ask for His forgiveness.",
                "(EVERYONE) Sing a song of forgiveness or redemption."
              ]
            },
            ask: {
              points: [
                "(SMALL GROUPS) Read Psalm 78:23, 24. Pray that the Holy Spirit will give us the heart of our Father God. Help us to give generously as He gives to us.",
                "(EVERYONE) Sing a song of consecration or willingness."
              ]
            },
            testify: {
              title: "Testify",
              content: "(SMALL GROUPS)\nForm groups of two or three within your small groups. Ask and answer: \"What did God help you do with yesterday's 24-Hour Challenge?\"\n\n(Yesterday's 24-Hour Challenge: Ask God to show you someone who is forgotten in your community. Ask Him what that forgotten person needs from you and from the Lord Jesus. Go minister to that person in Jesus' name before tomorrow's meeting. Read Acts 4:32-37 in preparation for tomorrow.)"
            },
            connectActivity: {
              title: "Connect Activity",
              content: "LEADER TO EVERYONE: Ask the people in your small group, \"What would be an easy (yet meaningful) thing for you to give away?\" Let everyone answer. Next ask everyone, \"What would be the most difficult thing for you to give away?"
            },
            worshipInWord: {
              points: [
                "Read Acts 4:32–37. What motivated the generosity of these church members in Acts? In what ways would our community and church family change if we practiced the kind of sharing described in this passage?"
              ]
            },
            insights: {
              author: "Ellen White",
              content: "Thus it will ever be when the Spirit of God takes possession of the life. Those whose hearts are filled with the love of Christ, will follow the example of Him who for our sake became poor, that through His poverty we might be made rich. Money, time, influence—all the gifts they have received from God's hand, they will value only as a means of advancing the work of the gospel. Thus it was in the early church; and when in the church of today it is seen that by the power of the Spirit the members have taken their affections from the things of the world, and that they are willing to make sacrifices in order that their fellow men may hear the gospel, the truths proclaimed will have a powerful influence upon the hearers. (The Acts of the Apostles, p. 71)"
            },
            prayerFocus: {
              paragraphs: [
                "LEADER TO EVERYONE: In your small groups, ask God to fill you with His deep love for the lost. Pray for God to replace our selfish hearts with generous, sacrificial hearts so we can carry out the final mission to reach every soul before He returns."
              ]
            },
            appeal: "LEADER TO EVERYONE: Who here tonight is convicted by the Holy Spirit to offer all that God has given you to be used to advance the gospel of Jesus Christ? Come and join me as we surrender our time, talents, possessions, and influence to Christ."
          }
        },
        challenge24Hour: {
          title: "24-Hour Challenge",
          content: "LEADER TO EVERYONE: Ask God what specific gift you could give Him of your time, talent, or money that would greatly further the gospel right now. When He tells you what that is, give it joyfully, sacrificially, and swiftly for the glory of Jesus alone!"
        }
      }
    }
  ]

  const currentDayData = prayerDays[currentDay - 1]

  const sabbathCelebration: SabbathCelebration = {
    title: "Sabbath Celebration",
    introduction: [
      "Design the final Sabbath of Ten Days of Prayer to celebrate God's goodness and mighty power. Tell how you have experienced the power of prayer and share the valuable spiritual insights gained during the past ten days. Rejoice in what God has done, is doing, and will do.",
      "The needs of each congregation are unique, so please work with local leaders to develop a specific plan for your church. Here are some possible items to include in your final Sabbath church service."
    ],
    theme: {
      year: "2025 Theme:",
      title: "But When You Pray . . . (Prayer Principles from Jesus)"
    },
    themeVerses: {
      intro: "Theme Verses:",
      verses: [
        "\"Lord, teach us to pray.\" (Luke 11:1, NKJV)",
        "",
        "Our Father in heaven, hallowed be Your name.",
        "Your kingdom come. Your will be done on earth as it is in heaven.",
        "Give us this day our daily bread. And forgive us our debts, as we forgive our debtors.",
        "And do not lead us into temptation, but deliver us from the evil one.",
        "For Yours is the kingdom and the power and the glory forever. Amen.",
        "(Matt. 6:9-13, NKJV)"
      ]
    },
    hymns: {
      title: "Possible Hymns:",
      list: [
        "Turn Your Eyes Upon Jesus (#290)",
        "Standing on the Promises (#518)",
        "It Is Well With My Soul (#530)",
        "Live Out Thy Life Within Me (#316)",
        "He Lives (#251)"
      ]
    },
    sermonIdeas: {
      title: "Sermon Ideas:",
      sections: [
        {
          title: "Single Sermon:",
          content: "Have a pastor, elder, or prayer leader preach a sermon about how we can live out the principles of the Lord's Prayer."
        },
        {
          title: "[OR]",
          content: "Short Summaries: Have the Ten Days of Prayer participants take turns offering short summaries (1–2 minutes) for each of the 10 daily prayer guides. Share the title, the main verse, and a key thought. (Plan ahead so summaries stay within 1–2 minutes. For most people, one minute is 125–150 spoken words.)"
        },
        {
          title: "[OR]",
          content: "Short Talks on a Related Theme: Enlist three members of different ages to give short talks (5–7 minutes) on a chosen theme, such as the Lord's Prayer or prayer stories from the Bible."
        }
      ]
    },
    otherIdeas: {
      title: "Other Program Ideas:",
      content: "Member testimonies of answered prayer, small-group prayer time, announcement of future prayer or service activities, children's story, special music selections, etc."
    }
  }

  return (
    <>
    <header className="text-center py-8 md:py-6 max-w-4xl mx-auto px-6 bg-gradient-to-br h-[calc(100vh-110px)] md:h-[calc(100vh-100px)] from-amber-900 via-amber-800 to-amber-900 shadow-lg flex flex-col justify-center">
        <img src="/adventist-logo.png" alt="Adventist Logo" className="mx-auto mb-4 h-12 md:h-56 h-48 drop-shadow-lg" />
        <h1 className="text-4xl md:text-5xl font-bold mb-2">
          <span className="text-white text-5xl md:text-6xl">10</span>
          <span className="text-amber-300 ml-2">DAYS OF</span>
          <br />
          <span className="text-amber-300">PRAYER</span>
        </h1>
        <h2 className="text-xl md:text-2xl text-white font-bold tracking-wide mb-3">UNLEASHED!</h2>
        <p className="text-white text-sm md:text-base mb-2">January 7-17, 2026</p>
        <p className="text-white/90 text-xs md:text-sm italic max-w-2xl mx-auto border-t border-white/20 pt-3 mt-3">
          "And I will pray the Father, and He will give you another Helper, that He may abide with you forever—the Spirit of truth".
        </p>
        <p className="text-amber-300 font-semibold mt-2 text-sm">JOHN 14:16, 17</p>
        <p className="text-xs md:text-sm text-white/70 mt-3">Published by the General Conference Ministerial Association</p>
        <p className="text-xs md:text-sm text-white/70">Daily Readings by Pr. Don MacLafferty</p>
      </header>
    <div className="flex flex-col gap-6 max-w-4xl mx-auto p-4 min-h-screen bg-gray-50">

      <main className="flex flex-col gap-8">
         
        <div className="sticky top-0 z-10 flex justify-center gap-2 flex-wrap bg-gray-50 py-3">
          {prayerDays.map((day) => (
            <button
              key={day.day}
              className={`sm:w-12 sm:h-12 w-8 h-8 rounded-full border-2 border-orange-500 font-semibold cursor-pointer transition-all duration-300 hover:scale-105 ${
                currentDay === day.day 
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30' 
                  : 'bg-white text-orange-600 hover:shadow-[0_4px_12px_rgba(249,115,22,0.3)]'
              }`}
              onClick={() => setCurrentDay(day.day)}
              title={`Day ${day.day}`}
            >
              {day.day}
            </button>
          ))}
          <button
            className={`sm:w-12 sm:h-12 w-8 h-8 rounded-full border-2 border-orange-500 font-semibold cursor-pointer transition-all duration-300 hover:scale-105 ${
              currentDay === 11 
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30' 
                : 'bg-white text-orange-600 hover:shadow-[0_4px_12px_rgba(249,115,22,0.3)]'
            }`}
            onClick={() => setCurrentDay(11)}
            title="Sabbath Celebration"
          >
            S
          </button>
        </div>

        <div className="bg-white md:p-8 px-2 py-8 border sm:border-gray-300 border-none rounded">
          {currentDay <= 10 ? (
            <>
              <div className="border-b-3 border-amber-400 pb-4 mb-8">
                <h2 className="text-2xl text-amber-900 my-0 mb-2 font-bold uppercase">DAY {currentDay} — {currentDayData.title}</h2>
                <p className="text-base text-orange-600 my-0 italic font-semibold">{currentDayData.scripture}</p>
              </div>

              <div className="text-left leading-relaxed text-gray-800">
                {currentDayData.sections.timeAlone && (
                  <section className="mb-8">
                    <h3 className="text-xl italic text-black my-0 mb-4 font-bold">{currentDayData.sections.timeAlone}</h3>
                  </section>
                )}

                {currentDayData.sections.prayer !== undefined && (
                  <section className="mb-8">
                    <h4 className="text-base font-bold text-black my-0 mb-3">Prayer</h4>
                    {currentDayData.sections.prayer && (
                      <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0">{currentDayData.sections.prayer}</p>
                    )}
                  </section>
                )}

                {currentDayData.sections.exploreWord && (
                  <section className="mb-8">
                    <h4 className="text-base font-bold text-black my-0 mb-3">Explore the Word</h4>
                    <ol className="my-0 pl-6 text-gray-900 list-decimal">
                      {currentDayData.sections.exploreWord.points.map((point, index) => (
                        <li key={index} className="mb-3 leading-relaxed">{point}</li>
                      ))}
                    </ol>
                  </section>
                )}

                {currentDayData.sections.insights && (
                  <section className="mb-8">
                    <h4 className="text-base font-bold text-black my-0 mb-3">Insights from {currentDayData.sections.insights.author}:</h4>
                    <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0 text-justify hyphens-auto">{currentDayData.sections.insights.content}</p>
                  </section>
                )}

                {currentDayData.sections.prayerFocus && (
                  <section className="mb-8">
                    <h4 className="text-base font-bold text-black my-0 mb-3">Prayer Focus</h4>
                    <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0">{currentDayData.sections.prayerFocus}</p>
                  </section>
                )}

                {currentDayData.sections.familyCircle && (
                  <section className="mb-8">
                    <h3 className="text-xl italic text-black my-0 mb-4 font-bold">{currentDayData.sections.familyCircle}</h3>
                  </section>
                )}

                {currentDayData.sections.connectActivity && (
                  <section className="mb-8">
                    <h4 className="text-base font-bold text-black my-0 mb-3">Connect Activity</h4>
                    <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0">{currentDayData.sections.connectActivity}</p>
                  </section>
                )}

                {/* Page 2 Sections */}
                {currentDayData.sections.prayerForHolySpirit && (
                  <section className="mb-8 mt-12 pt-8 border-t border-gray-300">
                    <h4 className="text-base font-bold text-black my-0 mb-3">{currentDayData.sections.prayerForHolySpirit.title}</h4>
                    <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0">{currentDayData.sections.prayerForHolySpirit.content}</p>
                  </section>
                )}

                {currentDayData.sections.exploreWord2 && (
                  <section className="mb-8">
                    <h4 className="text-base font-bold text-black my-0 mb-3">Explore the Word</h4>
                    <ol className="my-0 pl-6 text-gray-900 list-decimal">
                      {currentDayData.sections.exploreWord2.points.map((point, index) => (
                        <li key={index} className="mb-3 leading-relaxed">{point}</li>
                      ))}
                    </ol>
                  </section>
                )}

                {currentDayData.sections.insights2 && (
                  <section className="mb-8">
                    <h4 className="text-base font-bold text-black my-0 mb-3">Insights from {currentDayData.sections.insights2.author}:</h4>
                    <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0 text-justify hyphens-auto">{currentDayData.sections.insights2.content}</p>
                  </section>
                )}

                {currentDayData.sections.prayerFocus2 && (
                  <section className="mb-8">
                    <h4 className="text-base font-bold text-black my-0 mb-3">Prayer Focus</h4>
                    <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0">{currentDayData.sections.prayerFocus2}</p>
                  </section>
                )}

                {currentDayData.sections.churchFamily && (
                  <>
                    <section className="mb-8">
                      <h3 className="text-xl italic text-black my-0 mb-4 font-bold">{currentDayData.sections.churchFamily.title}</h3>
                    </section>

                    {currentDayData.sections.churchFamily.firstEveningMeeting && (
                      <section className="mb-8">
                        <h4 className="text-base font-bold text-black my-0 mb-3">{currentDayData.sections.churchFamily.firstEveningMeeting.title}</h4>
                        <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0">{currentDayData.sections.churchFamily.firstEveningMeeting.content}</p>
                      </section>
                    )}

                    {currentDayData.sections.churchFamily.groupActivity && (
                      <section className="mb-8">
                        <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0">{currentDayData.sections.churchFamily.groupActivity}</p>
                      </section>
                    )}

                    {currentDayData.sections.churchFamily.welcome && (
                      <section className="mb-8">
                        <h4 className="text-base font-bold text-black my-0 mb-3">{currentDayData.sections.churchFamily.welcome.title}</h4>
                      </section>
                    )}

                    {currentDayData.sections.churchFamily.worshipInPrayer && (
                      <section className="mb-8">
                        <h4 className="text-base font-bold text-black my-0 mb-3">{currentDayData.sections.churchFamily.worshipInPrayer.title}</h4>
                        <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0 font-medium bg-orange-50 p-4 border-l-[3px] border-orange-500 my-4">{currentDayData.sections.churchFamily.worshipInPrayer.leaderInstructions}</p>
                        
                        <div className="mt-4">
                          <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0">{currentDayData.sections.churchFamily.worshipInPrayer.praise.intro}</p>
                          <ol className="my-0 pl-6 text-gray-900 list-decimal">
                            {currentDayData.sections.churchFamily.worshipInPrayer.praise.points.map((point, index) => (
                              <li key={index} className="mb-3 leading-relaxed">{point}</li>
                            ))}
                          </ol>
                        </div>

                        {/* Page 3 Worship sections */}
                        {currentDayData.sections.churchFamily.worshipInPrayer.singPraise && (
                          <ol className="my-0 pl-6 text-gray-900 list-decimal" start={2}>
                            <li className="mb-3 leading-relaxed">{currentDayData.sections.churchFamily.worshipInPrayer.singPraise}</li>
                          </ol>
                        )}

                        {currentDayData.sections.churchFamily.worshipInPrayer.confess && (
                          <div className="mt-6 pt-4">
                            <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0"><strong>Confess:</strong></p>
                            <ol className="my-0 pl-6 text-gray-900 list-decimal">
                              {currentDayData.sections.churchFamily.worshipInPrayer.confess.points.map((point, index) => (
                                <li key={index} className="mb-3 leading-relaxed">{point}</li>
                              ))}
                            </ol>
                          </div>
                        )}

                        {currentDayData.sections.churchFamily.worshipInPrayer.repent && (
                          <div className="mt-6 pt-4">
                            <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0"><strong>Repent:</strong></p>
                            <ol className="my-0 pl-6 text-gray-900 list-decimal">
                              {currentDayData.sections.churchFamily.worshipInPrayer.repent.points.map((point, index) => (
                                <li key={index} className="mb-3 leading-relaxed">{point}</li>
                              ))}
                            </ol>
                          </div>
                        )}

                        {currentDayData.sections.churchFamily.worshipInPrayer.ask && (
                          <div className="mt-6 pt-4">
                            <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0"><strong>Ask:</strong></p>
                            <ol className="my-0 pl-6 text-gray-900 list-decimal">
                              {currentDayData.sections.churchFamily.worshipInPrayer.ask.points.map((point, index) => (
                                <li key={index} className="mb-3 leading-relaxed">{point}</li>
                              ))}
                            </ol>
                          </div>
                        )}

                        {currentDayData.sections.churchFamily.worshipInPrayer.testify && (
                          <div className="mt-6 pt-4">
                            <h4 className="text-base font-bold text-black my-0 mb-3">{currentDayData.sections.churchFamily.worshipInPrayer.testify.title}</h4>
                            <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0 font-medium bg-orange-50 p-4 border-l-[3px] border-orange-500 my-4">{currentDayData.sections.churchFamily.worshipInPrayer.testify.content}</p>
                          </div>
                        )}

                        {currentDayData.sections.churchFamily.worshipInPrayer.connectActivity && (
                          <div className="mt-6 pt-4">
                            <h4 className="text-base font-bold text-black my-0 mb-3">{currentDayData.sections.churchFamily.worshipInPrayer.connectActivity.title}</h4>
                            <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0 font-medium bg-orange-50 p-4 border-l-[3px] border-orange-500 my-4">{currentDayData.sections.churchFamily.worshipInPrayer.connectActivity.content}</p>
                          </div>
                        )}

                        {currentDayData.sections.churchFamily.worshipInPrayer.worshipInWord && (
                          <div className="mt-6 pt-4">
                            <h4 className="text-base font-bold text-black my-0 mb-3">Worship in Word</h4>
                            <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0">(SMALL GROUPS)</p>
                            <ol className="my-0 pl-6 text-gray-900 list-decimal">
                              {currentDayData.sections.churchFamily.worshipInPrayer.worshipInWord.points.map((point, index) => (
                                <li key={index} className="mb-3 leading-relaxed">{point}</li>
                              ))}
                            </ol>
                          </div>
                        )}

                        {currentDayData.sections.churchFamily.worshipInPrayer.insights && (
                          <div className="mt-6 pt-4">
                            <h4 className="text-base font-bold text-black my-0 mb-3">Insights from {currentDayData.sections.churchFamily.worshipInPrayer.insights.author}:</h4>
                            <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0 text-justify hyphens-auto">{currentDayData.sections.churchFamily.worshipInPrayer.insights.content}</p>
                          </div>
                        )}

                        {currentDayData.sections.churchFamily.worshipInPrayer.prayerFocus && (
                          <div className="mt-6 pt-4">
                            <h4 className="text-base font-bold text-black my-0 mb-3">Prayer Focus</h4>
                            {currentDayData.sections.churchFamily.worshipInPrayer.prayerFocus.paragraphs.map((para, index) => (
                              <p key={index} className={index === 0 ? "text-[0.95rem] leading-relaxed text-gray-900 my-0 font-medium bg-orange-50 p-4 border-l-[3px] border-orange-500 my-4" : "text-[0.95rem] leading-relaxed text-gray-900 my-0"}>{para}</p>
                            ))}
                          </div>
                        )}

                        {currentDayData.sections.churchFamily.worshipInPrayer.appeal && (
                          <div className="mt-6 pt-4">
                            <h4 className="text-base font-bold text-black my-0 mb-3">Appeal</h4>
                            <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0 font-medium bg-orange-50 p-4 border-l-[3px] border-orange-500 my-4">{currentDayData.sections.churchFamily.worshipInPrayer.appeal}</p>
                          </div>
                        )}
                      </section>
                    )}
                  </>
                )}

                {/* Page 4 Section */}
                {currentDayData.sections.challenge24Hour && (
                  <section className="mb-8 mt-12 pt-8 border-t border-gray-300">
                    <h4 className="text-base font-bold text-black my-0 mb-3">{currentDayData.sections.challenge24Hour.title}</h4>
                    <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0 font-medium bg-orange-50 p-4 border-l-[3px] border-orange-500 my-4">{currentDayData.sections.challenge24Hour.content}</p>
                  </section>
                )}

                {!currentDayData.sections.exploreWord && !currentDayData.sections.insights && (
                  <p className="text-center text-gray-500 italic p-8">Content coming soon...</p>
                )}
              </div>
            </>
          ) : (
            <>
              <div className="border-b-3 border-amber-400 pb-4 mb-8">
                <h2 className="text-2xl text-amber-900 my-0 mb-2 font-bold">{sabbathCelebration.title}</h2>
              </div>

              <div className="text-left leading-relaxed text-gray-800">
                {sabbathCelebration.introduction.map((para, index) => (
                  <p key={index} className="text-[0.95rem] leading-relaxed text-gray-900 mb-4">{para}</p>
                ))}

                <section className="mb-8">
                  <h4 className="text-base font-bold text-black my-0 mb-3">{sabbathCelebration.theme.year}</h4>
                  <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0">{sabbathCelebration.theme.title}</p>
                </section>

                <section className="mb-8">
                  <h4 className="text-base font-bold text-black my-0 mb-3">{sabbathCelebration.themeVerses.intro}</h4>
                  {sabbathCelebration.themeVerses.verses.map((verse, index) => (
                    <p key={index} className="text-[0.95rem] leading-relaxed text-gray-900 my-0">{verse}</p>
                  ))}
                </section>

                <section className="mb-8">
                  <h4 className="text-base font-bold text-black my-0 mb-3">{sabbathCelebration.hymns.title}</h4>
                  <ul className="my-0 pl-6 text-gray-900 list-none">
                    {sabbathCelebration.hymns.list.map((hymn, index) => (
                      <li key={index} className="mb-2 leading-relaxed">{hymn}</li>
                    ))}
                  </ul>
                </section>

                <section className="mb-8">
                  <h4 className="text-base font-bold text-black my-0 mb-3">{sabbathCelebration.sermonIdeas.title}</h4>
                  {sabbathCelebration.sermonIdeas.sections.map((section, index) => (
                    <div key={index} className="mb-4">
                      <p className="text-[0.95rem] font-semibold text-gray-900 my-0">{section.title}</p>
                      <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0">{section.content}</p>
                    </div>
                  ))}
                </section>

                <section className="mb-8">
                  <h4 className="text-base font-bold text-black my-0 mb-3">{sabbathCelebration.otherIdeas.title}</h4>
                  <p className="text-[0.95rem] leading-relaxed text-gray-900 my-0">{sabbathCelebration.otherIdeas.content}</p>
                </section>
              </div>
            </>
          )}
        </div>

        {currentDay <= 10 && (
          <PrayerJournal 
            currentDay={currentDay}
            notes={notes}
            onNotesChange={handleNotesChange}
          />
        )}

        <div className="sticky top-0 z-10 mt-6 flex justify-between items-center p-3 md:p-6 bg-white rounded-xl shadow-md gap-2">
          <button
            onClick={() => setCurrentDay(Math.max(1, currentDay - 1))}
            disabled={currentDay === 1}
            className="py-2 px-3 md:py-3 md:px-6 rounded-full border-2 border-orange-500 bg-transparent text-orange-600 text-sm md:text-base font-semibold cursor-pointer transition-all duration-300 hover:bg-orange-500 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
          >
            ← Previous
          </button>
          <span className="font-semibold text-amber-900 text-sm md:text-lg whitespace-nowrap">
            {currentDay <= 10 ? `Day ${currentDay} of 10` : 'Sabbath Celebration'}
          </span>
          <button
            onClick={() => setCurrentDay(Math.min(11, currentDay + 1))}
            disabled={currentDay === 11}
            className="py-2 px-3 md:py-3 md:px-6 rounded-full border-2 border-orange-500 bg-transparent text-orange-600 text-sm md:text-base font-semibold cursor-pointer transition-all duration-300 hover:bg-orange-500 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next →
          </button>
        </div>
      </main>
    </div>
    <InstallPrompt />
    <ScrollToTop />
    <Footer />
    <Analytics />
    </>
  )
}

export default App
