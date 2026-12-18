import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Korean audio to text',
  h1: 'Korean audio to text, in Hangul with timestamps',
  lead: 'Turn Korean speech from a video, a voice message or a lecture into Hangul text with a time on each line. 음성 텍스트 변환, free and with no login.',
  browserLead:
    'Turn Korean speech from a video, a voice message or a lecture into Hangul text with a time on each line. 음성 텍스트 변환, free, with no login, and the file never leaves your device.',
  dropKind: 'video',
  dropNoun: 'Korean video or audio',

  whyTitle: 'Korean speech to text, written in Hangul',
  why: [
    'Korean is spoken by tens of millions of people in South Korea and North Korea and by communities in Japan, China, the United States and Central Asia. People search for 음성 텍스트 변환, Korean speech to text or Korean video to text when they need a 강의 (lecture), a 회의 (meeting), an 인터뷰 (interview), a podcast, a YouTube video or a voice message as text. This page gives you Hangul text with a timestamp on every line, and it opens the uploader with Korean already chosen under Language.',
    'Korean is one of the harder languages we measured. Even the larger model gets about 24 words in 100 wrong on clean speech, and part of that is spacing rather than wrong words. Treat the result as a good first draft that you correct while you listen, and read the sections below for what to look at.',
  ],

  workedExample: {
    title: "Keep the original level of formality",
    text: "Illustrative example: “자료를 보내 주세요” is a polite request. Keep its polite ending in a verbatim transcript and replay technical terms or names separately.",
  },

  sections: [
    {
      title: 'Spacing, endings and speech levels to check',
      bullets: [
        {
          title: 'Word spacing (띄어쓰기).',
          text: 'Korean writers disagree about where the spaces go, and a recogniser has to guess. Part of the error count in our test was only a space in a different place. For searching and reading it hardly matters; for subtitles and published text, read each line once.',
        },
        {
          title: 'Particles and endings.',
          text: 'Short particles such as 은/는, 이/가 and 을/를 and the verb endings carry the grammar, and they are quiet in fast speech, so they are what is most often changed or dropped. If a sentence reads oddly, replay the line.',
        },
        {
          title: 'Speech levels.',
          text: 'Korean changes the ending with politeness: the formal 합니다, the softer 해요 and the casual 해. The transcript writes what was said, so a mixture of styles in the text usually means the speakers really mixed them.',
        },
        {
          title: 'Numbers and loanwords.',
          text: 'Korean counts in two systems, and English loanwords are written in Hangul. Numbers can come out as digits or as words, so check dates, prices and phone numbers against the audio.',
        },
      ],
    },
    {
      title: 'Korean recordings and speech styles',
      paragraphs: [
        'Standard Seoul Korean is what news, lectures and most video use. Regional speech (사투리), from the south coast to Jeju Island, can differ a lot in sound and in words, and strong dialect is harder for a recogniser than standard speech. Speech that mixes in English terms, as many offices and classrooms do, needs a second look at those words.',
        'Names are easy to get wrong because foreign names and brands can be spelled in more than one way in Hangul. Put the names of people, companies and places into the vocabulary hint under More options, spelled the way you want them to appear, and they will be written the same way each time.',
      ],
    },
    {
      title: 'How accurate is Korean transcription here?',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 30 clean Korean clips, people reading sentences aloud. Standard got about 30 words in 100 wrong and High accuracy about 24. Korean is counted by words, so a space in a different place counts as an error, which makes the number look worse than the text reads.',
        'On 10 clips made to sound like a chat-app voice note, Standard went from about 26 to about 28 wrong words in 100 and High accuracy from about 19 to about 20. For Korean, choose High accuracy whenever you can; on Standard, expect a draft that needs real editing.',
      ],
    },
  ],

  howTitle: 'How to convert Korean audio to text',
  howToDescription:
    'Add a Korean recording, choose the quality, press Transcribe, check the spacing and names and download the transcript.',
  steps: [
    {
      title: 'Add your Korean recording',
      text: 'Put the file in the drop box above, or press Choose a file. Phone videos, voice messages and MP3 or M4A recordings all work. The uploader opens with Korean chosen under Language.',
    },
    {
      title: 'Choose High accuracy, then press Transcribe',
      text: 'For Korean, High accuracy or Best accuracy is the better choice: it is slower and makes clearly fewer mistakes than Standard. Then press Transcribe.',
      browser: {
        text: 'For Korean, High accuracy or Best accuracy is the better choice: it is slower and makes clearly fewer mistakes than Standard, if your device offers them (a choice it cannot run is greyed out, with the reason); each is a larger first-time download. Then press Transcribe.',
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
      title: 'Check the spacing and names, then download',
      text: 'Read the lines marked as unsure, look at the spacing, at names and at numbers, then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Korean transcripts',
  formatsIntro: 'Whatever the recording format, only its sound is read. Hangul is kept in every download, saved as UTF-8.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Korean text to read, quote and paste' },
    { name: 'SRT', use: 'Korean subtitles (자막) for players and editors' },
    { name: 'VTT', use: 'Korean subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Korean transcripts',
  tips: [
    {
      title: 'Set the language to Korean.',
      text: 'Auto-detect decides from the start of the file. A video that opens with music, or with an English line, can be taken for another language. Choosing Korean avoids that.',
    },
    {
      title: 'Pick High accuracy for Korean speech.',
      text: 'In our test the larger model made 6 to 7 points fewer errors than the smaller one on clean speech and 8 fewer on voice-note audio. For Korean, it is the setting that matters most.',
    },
    {
      title: 'Add names and terms to the vocabulary hint.',
      text: 'Names of people, companies, courses and places come out the same way every time when they are in the hint under More options, spelled as you want them.',
    },
    {
      title: 'Read the spacing before you make subtitles.',
      text: 'A subtitle line breaks where the text breaks, so a space in the wrong place can split a word across two lines. Read each line once, then export the SRT.',
    },
  ],

  faqs: [
    {
      question: 'Can I convert Korean audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can transcribe as many Korean recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Korean speech to text?',
      answer:
        'Korean is one of the harder languages. On 30 clean clips, Standard got about 30 words in 100 wrong and High accuracy about 24, and part of that is spacing. Choose High accuracy, and expect to correct names, numbers and endings.',
    },
    {
      question: 'Does it write Korean in Hangul with the right spacing?',
      answer:
        'It writes Hangul, not romanised text. Spacing is the weak spot: the recogniser sometimes puts a space where a writer would not, or leaves one out, so read the text once before you publish it.',
    },
    {
      question: 'Can I get English text from Korean audio?',
      answer:
        'Yes. In More options, set Output to Translate to English. The translation is automatic, so read it before you use it, especially for names and numbers.',
    },
    {
      question: 'Can I make Korean subtitles for a video?',
      answer:
        'Yes. Transcribe the video, correct the text, download SRT or VTT and add that file as the subtitles of your video in YouTube Studio or in your editor. The guide to adding subtitles shows each step.',
    },
  ],

  links: [
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Get an English draft of a Korean lecture, interview or video.',
    },
    {
      label: 'Meeting recording to text',
      path: '/meeting-recording-to-text',
      note: 'Turn a Korean 회의 recording into text with a time on each line.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put the Korean SRT or VTT file on a video in YouTube, VLC or an editor.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'Korean measured on 30 test clips: about 30 wrong words in 100 on Standard and 24 on High accuracy.',
    },
  ],
};
