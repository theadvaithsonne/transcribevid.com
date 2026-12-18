import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Vietnamese audio to text',
  h1: 'Vietnamese audio to text, with every tone mark',
  lead: 'Turn Vietnamese speech from a video, a voice message or a lecture into text with every tone mark in place and a time on each line. Chuyển giọng nói thành văn bản, free and with no login.',
  browserLead:
    'Turn Vietnamese speech from a video, a voice message or a lecture into text with every tone mark in place and a time on each line. Chuyển giọng nói thành văn bản, free, with no login, and the file never leaves your device.',
  dropKind: 'video',
  dropNoun: 'Vietnamese video or audio',

  whyTitle: 'Vietnamese speech to text, with the tones in the writing',
  why: [
    'Vietnamese is spoken by close to a hundred million people in Vietnam and by Vietnamese communities in the United States, Australia, France and many other countries. People search for chuyển video thành văn bản, Vietnamese speech to text or Vietnamese audio to text when they need a bài giảng (lecture), a cuộc họp (meeting), a phỏng vấn (interview), a podcast, a TikTok or YouTube video, or a voice message from a chat app such as Zalo as text. This page gives you Vietnamese text with a timestamp on every line, and it opens the uploader with Vietnamese already chosen under Language.',
    'Vietnamese is a middle case in our measurements: far better than Hindi on the smaller model, and clearly good on the larger one. The tone marks are where mistakes hide, so the sections below say what to check.',
  ],

  workedExample: {
    title: "Check the accents in a destination",
    text: "Illustrative example: “Tôi sẽ đến Đà Nẵng lúc tám giờ” includes a destination and a time. Replay Đà Nẵng and tám giờ before publishing the caption.",
  },

  sections: [
    {
      title: 'The tone marks and letters to check',
      bullets: [
        {
          title: 'Tone marks.',
          text: 'Vietnamese has six tones, and the mark changes the word: ma, má, mà, mả, mã and mạ are six different words. The transcript carries the marks, but they are the first thing to look at in names and in words that sound alike.',
        },
        {
          title: 'ă, â, ê, ô, ơ, ư and đ.',
          text: 'These are separate letters, not decorated versions of a, e, o, u and d. Downloads are saved as UTF-8 so they survive, but a program that strips accents will wreck the text.',
        },
        {
          title: 'Names.',
          text: 'Vietnamese names put the family name first and are written as separate syllables, such as Nguyễn Văn An. The recogniser often writes them well, but a name it has not met is a guess, so check every name against what you know.',
        },
        {
          title: 'English words and numbers.',
          text: 'Speakers mix in English words, brands and units, and say long numbers in groups. Replay the line when a number, a date or a foreign word matters.',
        },
      ],
    },
    {
      title: 'Vietnamese recordings and speech styles',
      paragraphs: [
        'Northern, Central and Southern speech differ in sounds and in some words. The writing is the same, but a strong accent or local words can make a line go wrong, so replay the lines marked as unsure instead of trusting them.',
        'Fast conversation, background noise and several people at once are harder than a lecture or a news read. Put the names of people, courses, companies and places into the vocabulary hint under More options, spelled the way you want them to appear, and they will be written the same way each time.',
      ],
    },
    {
      title: 'How accurate is Vietnamese transcription here?',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 30 clean Vietnamese clips, people reading sentences aloud. Standard got about 20 words in 100 wrong and High accuracy about 9, less than half as many.',
        'On 10 clips made to sound like a chat-app voice note, Standard went from about 20 to about 25 wrong words in 100, while High accuracy stayed at about 7 to 8 and lost nothing. So for a voice message, a call or text you will publish, choose High accuracy; Standard is a draft you correct while listening.',
      ],
    },
  ],

  howTitle: 'How to convert Vietnamese audio to text',
  howToDescription:
    'Add a Vietnamese recording, choose the quality, press Transcribe, check the tone marks and names and download the transcript.',
  steps: [
    {
      title: 'Add your Vietnamese recording',
      text: 'Put the file in the drop box above, or press Choose a file. Phone videos, voice messages and MP3 or M4A recordings all work. The uploader opens with Vietnamese chosen under Language.',
    },
    {
      title: 'Choose the quality, then press Transcribe',
      text: 'For Vietnamese, High accuracy or Best accuracy is slower and makes far fewer mistakes than Standard, so choose it for anything you will keep or publish. Then press Transcribe.',
      browser: {
        text: 'For Vietnamese, High accuracy or Best accuracy is slower and makes far fewer mistakes than Standard, if your device offers them (a choice it cannot run is greyed out, with the reason); each is a larger first-time download. Then press Transcribe.',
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
      title: 'Check the tone marks and names, then download',
      text: 'Read the lines marked as unsure, look at tone marks, at names and at numbers, then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Vietnamese transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. Every tone mark and the letters ă, â, ê, ô, ơ, ư and đ are kept in every download, saved as UTF-8.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Vietnamese text to read, quote and paste' },
    { name: 'SRT', use: 'Vietnamese subtitles (phụ đề) for players and editors' },
    { name: 'VTT', use: 'Vietnamese subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Vietnamese transcripts',
  tips: [
    {
      title: 'Set the language to Vietnamese.',
      text: 'Auto-detect decides from the start of the file. A clip that opens with music, or with an English line, can be taken for another language. Choosing Vietnamese avoids that.',
    },
    {
      title: 'Use High accuracy for Vietnamese voice messages.',
      text: 'On compressed phone audio the smaller model lost about five points in our test and the larger one nothing. For anything that came through a chat app, the larger one is worth the wait.',
    },
    {
      title: 'Give the vocabulary hint your Vietnamese names.',
      text: 'Names such as Nguyễn Thị Hương or Đà Nẵng, and the technical words of your subject, are written correctly more often when they are in the hint under More options.',
    },
    {
      title: 'Search for the tone marks you doubt.',
      text: 'If one word matters, such as a name, search the text for it and replay each place it appears. Words that differ only by a tone mark are the usual slip.',
    },
  ],

  faqs: [
    {
      question: 'Can I convert Vietnamese audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can transcribe as many Vietnamese recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Vietnamese speech to text?',
      answer:
        'Good on High accuracy and workable on Standard. On 30 clean clips, Standard got about 20 words in 100 wrong and High accuracy about 9. Noise, strong accents and several people at once make it worse, and names and numbers need the most checking.',
    },
    {
      question: 'Does it write the tone marks and the letters ă, ơ and đ?',
      answer:
        'Yes, the transcript is written with full diacritics. Words that differ only by a tone mark can still be mixed up, so check names and key words against the audio.',
    },
    {
      question: 'Can I get English text from Vietnamese audio?',
      answer:
        'Yes. In More options, set Output to Translate to English. The translation is automatic, so read it before you use it, especially for names and numbers.',
    },
    {
      question: 'Can I make Vietnamese subtitles for a video?',
      answer:
        'Yes. Transcribe the video, correct the text, download SRT or VTT and add that file as the subtitles of your video in YouTube Studio or in your editor. The guide to adding subtitles shows each step.',
    },
  ],

  links: [
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Get an English draft of a Vietnamese lecture, interview or video.',
    },
    {
      label: 'Lecture to text',
      path: '/lecture-to-text',
      note: 'Turn a long Vietnamese bài giảng into searchable text with times.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put the Vietnamese SRT or VTT file on a video in YouTube, VLC or an editor.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'Vietnamese measured on 30 test clips: about 20 wrong words in 100 on Standard and 9 on High accuracy.',
    },
  ],
};
