import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Thai audio to text',
  h1: 'Thai audio to text, with tone marks and timestamps',
  lead: 'Turn Thai speech from a video, a voice message or a meeting recording into Thai text with the tone marks in place and a time on each line. แปลงเสียงเป็นข้อความ, free and with no login.',
  browserLead:
    'Turn Thai speech from a video, a voice message or a meeting recording into Thai text with the tone marks in place and a time on each line. แปลงเสียงเป็นข้อความ, free, with no login, and the file never leaves your device.',
  dropKind: 'video',
  dropNoun: 'Thai video or audio',

  whyTitle: 'Thai speech to text, written without word spaces',
  why: [
    'Thai is the language of tens of millions of people in Thailand and of Thai communities abroad. People search for ถอดเสียง, Thai speech to text or Thai video to text when they need a การประชุม (meeting), a สัมภาษณ์ (interview), a lecture, a podcast, a TikTok or YouTube video, or a voice message from a chat app such as LINE as text. This page gives you Thai text with a timestamp on every line, and it opens the uploader with Thai already chosen under Language.',
    'Thai is written with no spaces between words, which makes it harder to measure and to read back. We counted errors by characters rather than words, and the sections below say what to check before you use the text.',
  ],

  workedExample: {
    title: "Split a subtitle between phrases",
    text: "Illustrative example: in “พรุ่งนี้ประชุมตอนเก้าโมง,” keep “ตอนเก้าโมง” together if you split the cue. Replay the time and preview the result in your subtitle player.",
  },

  sections: [
    {
      title: 'What to check in Thai text',
      bullets: [
        {
          title: 'No spaces between words.',
          text: 'A Thai space usually marks the end of a phrase or a sentence, not of a word. The recogniser decides where to put them, so a line can look run together or be split in an odd place. The meaning is the same, but look at it before you publish.',
        },
        {
          title: 'Subtitle line breaks.',
          text: 'Some players break a long line only at a space, and Thai text has few of them, so a long Thai subtitle line can wrap in the middle of a word. Keep each line short and test the SRT in the player you will use.',
        },
        {
          title: 'Tone marks and vowels.',
          text: 'Thai stacks vowels and tone marks above and below the consonants. They are in the text, but older software and some fonts draw them badly. If a mark looks wrong, view the text in another font before you blame the transcript.',
        },
        {
          title: 'Polite endings and years.',
          text: 'Speakers end sentences with ครับ (men) or ค่ะ (women), and the transcript writes them as said. Years are usually spoken in the Buddhist Era, so 2026 is พ.ศ. 2569; check that a year in the text is the one you meant.',
        },
      ],
    },
    {
      title: 'Thai recordings and speech styles',
      paragraphs: [
        'Central Thai, the speech of Bangkok, is what news, lectures and most video use. Regional speech such as Isan, Northern or Southern Thai is harder, and a recording where people switch between a local language and Thai will have gaps where the switch happens.',
        'Meetings and videos in Thailand mix in English words, brand names and the names of people. Put the names and terms into the vocabulary hint under More options, spelled the way you want them to appear, and they will be written the same way each time.',
      ],
    },
    {
      title: 'How accurate is Thai transcription here?',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 30 clean Thai clips, people reading sentences aloud. Because Thai has no word spaces, we counted wrong characters instead of wrong words: Standard got about 18 characters in 100 wrong and High accuracy about 10.',
        'On 10 clips made to sound like a chat-app voice note, Standard went from about 14 to about 18 wrong characters in 100 and High accuracy from about 7 to about 10. So High accuracy is the better choice for Thai, and above all for voice messages, calls and noisy rooms.',
      ],
    },
  ],

  howTitle: 'How to convert Thai audio to text',
  howToDescription:
    'Add a Thai recording, choose the quality, press Transcribe, check the line breaks and names and download the transcript.',
  steps: [
    {
      title: 'Add your Thai recording',
      text: 'Put the file in the drop box above, or press Choose a file. Phone videos, voice messages and MP3 or M4A recordings all work. The uploader opens with Thai chosen under Language.',
    },
    {
      title: 'Choose the quality, then press Transcribe',
      text: 'Standard is fine for a clear voice. For voice messages, calls, noise or anything you will publish, High accuracy or Best accuracy is slower and makes fewer mistakes. Then press Transcribe.',
      browser: {
        text: 'Standard is fine for a clear voice. For voice messages, calls, noise or anything you will publish, High accuracy or Best accuracy is slower and makes fewer mistakes, if your device offers them (a choice it cannot run is greyed out, with the reason); each is a larger first-time download. Then press Transcribe.',
      },
    },
    {
      title: 'Follow the progress',
      text: 'Lines appear with their times while the file is processed. Enhance audio is on by default and evens out quiet speakers.',
      browser: {
        text: 'Lines appear with their times while the file is processed. Enhance audio is on by default and evens out quiet speakers. The first time, your browser also downloads the speech model once and keeps it for later.',
      },
    },
    {
      title: 'Check the line breaks and names, then download',
      text: 'Read the lines marked as unsure, look at where phrases are split, at names and at numbers, then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Thai transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. Thai letters, vowels and tone marks are kept in every download, saved as UTF-8.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Thai text to read, quote and paste' },
    { name: 'SRT', use: 'Thai subtitles (คำบรรยาย) for players and editors' },
    { name: 'VTT', use: 'Thai subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Thai transcripts',
  tips: [
    {
      title: 'Set the language to Thai.',
      text: 'Auto-detect decides from the start of the file. A clip that opens with music, or with an English line, can be taken for another language. Choosing Thai avoids that.',
    },
    {
      title: 'Choose High accuracy for Thai voice messages.',
      text: 'On compressed phone audio the smaller model lost about four points in our test and the larger one about three, and the larger one started far lower. For anything from a chat app, use it.',
    },
    {
      title: 'Put Thai and English names in the vocabulary hint.',
      text: 'Names of people, shops, brands and places are written the same way each time when they are in the hint under More options, spelled as you want them.',
    },
    {
      title: 'Test Thai subtitles in your own player.',
      text: 'Export the SRT, load it in the player or editor you will use, and watch a long line wrap. If it breaks inside a word, split the line in the editor.',
    },
  ],

  faqs: [
    {
      question: 'Can I convert Thai audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can transcribe as many Thai recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Thai speech to text?',
      answer:
        'Usable for clear speech and better on High accuracy. On 30 clean clips, counted by characters, Standard got about 18 in 100 wrong and High accuracy about 10. Noise, regional speech and names make it worse, and numbers need checking.',
    },
    {
      question: 'Why does the Thai text have so few spaces?',
      answer:
        'Because Thai is written that way. A space marks a phrase or a sentence, not a word, and the recogniser chooses where to put them. If a line looks run together, the meaning is still there; add or remove spaces in the editor if you need a tidier result.',
    },
    {
      question: 'Can I get English text from Thai audio?',
      answer:
        'Yes. In More options, set Output to Translate to English. The translation is automatic, so read it before you use it, especially for names and numbers.',
    },
    {
      question: 'Can I make Thai subtitles for a video?',
      answer:
        'Yes. Transcribe the video, correct the text, download SRT or VTT and add that file as the subtitles of your video in YouTube Studio or in your editor. The guide to adding subtitles shows each step.',
    },
  ],

  links: [
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Get an English draft of a Thai interview, talk or video.',
    },
    {
      label: 'Meeting recording to text',
      path: '/meeting-recording-to-text',
      note: 'Turn a Thai meeting recording into text with a time on each line.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put the Thai SRT or VTT file on a video in YouTube, VLC or an editor.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'Thai measured on 30 test clips, counted by characters: 18 wrong in 100 on Standard and 10 on High accuracy.',
    },
  ],
};
