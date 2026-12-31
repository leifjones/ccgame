'use strict';
const room='media/room.webp';
const sheet=new Image();
sheet.src='media/flowers.png';
const {prayers,quote,talk,story,kids}={
  "talk": [
    [
      -1,
      "When you look in a mirror, what do you see? Now imagine the mirror covered in dust. Can you still see your smile?"
    ],
    [
      -1,
      "Our hearts are like mirrors. When we hold on to anger, it's a little like letting dust settle on the glass."
    ],
    [
      -1,
      "Forgiving someone helps clear the dust away. Then our hearts can reflect the light of God's love."
    ],
    [
      -1,
      "O Son of Spirit! My first counsel is this: Possess a pure, kindly and radiant heart . . ."
    ],
    [
      -1,
      "Counsel means advice. Suppose two children both need the yellow pencil. What advice would you give them?"
    ],
    [
      -1,
      "To possess something means to have it. We can have a kindly heart and notice when a friend needs a turn."
    ],
    [
      -1,
      "Radiant means shining. Think how a friend's smile can brighten your whole day!"
    ],
    [
      -1,
      "Look at the children sharing flowers. As you color, think of someone whose day you could brighten."
    ]
  ],
  "story": [
    [
      -1,
      "‘Abdu’l-Bahá could always tell what was in a person’s heart, and He greatly loved people whose hearts were pure and radiant."
    ],
    [
      -1,
      "There was a lady who had the honor of being the guest of ‘Abdu’l-Bahá at dinner."
    ],
    [
      -1,
      "As she sat listening to His words of wisdom, she looked at a glass of water in front of her and thought,"
    ],
    [
      0,
      "What was she thinking about?"
    ],
    [
      -1,
      "“Oh! If only ‘Abdu’l-Bahá would take my heart and empty it of every earthly desire and then refill it with Divine love and understanding, just as you would do with this glass of water.”"
    ],
    [
      1,
      "She didn't even say it out loud?"
    ],
    [
      -1,
      "This thought passed through her mind quickly, and she did not say anything about it, but soon something happened that made her realize ‘Abdu’l-Bahá had known what she was thinking."
    ],
    [
      -1,
      "While He was in the middle of His talk, He paused to call over an attendant and said a few words to him softly."
    ],
    [
      -1,
      "The attendant quietly came to the lady’s place at the table, took her glass, emptied it, and put it back in front of her."
    ],
    [
      2,
      "Wait, why did he take the glass away?"
    ],
    [
      -1,
      "A little later, ‘Abdu’l-Bahá, while continuing to talk, picked up a pitcher of water from the table, and in a most natural way, slowly refilled the lady’s empty glass."
    ],
    [
      4,
      "Just like she imagined!"
    ],
    [
      -1,
      "No one noticed what had happened, but the lady knew that ‘Abdu’l-Bahá was answering her heart’s desire."
    ],
    [
      -1,
      "She was filled with joy. Now she knew that hearts and minds were like open books to ‘Abdu’l-Bahá, Who read them with great love and kindliness."
    ],
    [
      3,
      "She knew He understood her!"
    ]
  ],
  "prayers": [
    [
      "Educate these children",
      "‘Abdu’l-Bahá",
      "O God! Educate these children. These children are the plants of Thine orchard, the flowers of Thy meadow, the roses of Thy garden. Let Thy rain fall upon them; let the Sun of Reality shine upon them with Thy love. Let Thy breeze refresh them in order that they may be trained, grow and develop, and appear in the utmost beauty. Thou art the Giver. Thou art the Compassionate."
    ],
    [
      "A Pure Heart",
      "‘Abdu’l-Bahá",
      "He is God! O God, My God! Bestow upon me a pure heart like unto a pearl."
    ]
  ],
  "quote": "O Son of Spirit! My first counsel is this: Possess a pure, kindly and radiant heart . . .",
  "kids": [
    "Kai",
    "Zuri",
    "Finn",
    "Lina",
    "Sami"
  ]
};
// 0–7 lesson talk, 8–22 story, 23–29 openings, 30–36 closings,
// 37–39 mirror responses, 40–49 definition and question pairs.
const audioClips=["media/0.mp3", "media/1.mp3", "media/2.mp3", "media/3.mp3", "media/4.mp3", "media/5.mp3", "media/6.mp3", "media/7.mp3", "media/8.mp3", "media/9.mp3", "media/10.mp3", "media/11.mp3", "media/12.mp3", "media/13.mp3", "media/14.mp3", "media/15.mp3", "media/16.mp3", "media/17.mp3", "media/18.mp3", "media/19.mp3", "media/20.mp3", "media/21.mp3", "media/22.mp3", "media/23.mp3", "media/24.mp3", "media/25.mp3", "media/26.mp3", "media/27.mp3", "media/28.mp3", "media/29.mp3", "media/30.mp3", "media/31.mp3", "media/32.mp3", "media/33.mp3", "media/34.mp3", "media/35.mp3", "media/36.mp3", "media/37.mp3", "media/38.mp3", "media/39.mp3", "media/40.mp3", "media/41.mp3", "media/42.mp3", "media/43.mp3", "media/44.mp3", "media/45.mp3", "media/46.mp3", "media/47.mp3", "media/48.mp3", "media/49.mp3"];
const score=[["O", 0.441, 0.613, 0], ["Son", 0.613, 1.05, 0], ["of", 1.05, 1.257, 0], ["Spirit!", 1.257, 1.915, 0], ["O", 3.141, 3.315, 1], ["Son", 3.315, 3.754, 1], ["of", 3.754, 3.962, 1], ["Spirit!", 3.962, 4.623, 1], ["My", 5.818, 6.018, 2], ["first", 6.018, 6.506, 2], ["counsel", 6.506, 7.293, 2], ["is", 7.293, 7.478, 2], ["this", 7.478, 7.984, 2], ["My", 8.518, 8.718, 3], ["first", 8.718, 9.208, 3], ["counsel", 9.208, 9.997, 3], ["is", 9.997, 10.183, 3], ["this", 10.183, 10.69, 3], ["Possess", 11.158, 11.759, 4], ["a", 11.759, 11.837, 4], ["pure,", 11.837, 12.395, 4], ["kindly", 12.543, 13.205, 4], ["and", 13.205, 13.386, 4], ["radiant", 13.386, 14.05, 4], ["heart", 14.05, 14.647, 4], ["That", 15.223, 15.581, 5], ["thine", 15.581, 15.99, 5], ["may", 15.99, 16.29, 5], ["be", 16.29, 16.533, 5], ["a", 16.533, 16.605, 5], ["sovereignty", 16.605, 17.691, 5], ["Ancient,", 19.256, 20.14, 6], ["imperishable", 20.289, 21.501, 6], ["and", 21.501, 21.688, 6], ["everlasting", 21.688, 22.76, 6], ["Ancient,", 23.3, 24.124, 7], ["imperishable", 24.262, 25.472, 7]];
