import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Ukrainian audio to text',
  h1: 'Ukrainian audio to text, with і, ї, є, ґ and timestamps',
  lead: 'Turn Ukrainian speech from a video, a voice message or a recording into text with і, ї, є and ґ in place and a time on each line. Аудіо в текст is free here, with no login.',
  browserLead:
    'Turn Ukrainian speech from a video, a voice message or a recording into text with і, ї, є and ґ in place and a time on each line. Аудіо в текст is free here, with no login, and the file never leaves your device.',
  dropKind: 'video',
  dropNoun: 'Ukrainian video or audio',

  whyTitle: 'Ukrainian speech to text, in Ukrainian spelling',
  why: [
    'Ukrainian is the official language of Ukraine and is spoken by tens of millions of people, with large communities in Poland, Germany, Canada and many other countries. People search for транскрибація аудіо, відео в текст or голос у текст when they need a лекція (lecture), нарада (work meeting), інтерв’ю (interview), a podcast, a YouTube video or a Telegram or Viber voice message as text. This page gives you Ukrainian text with a timestamp on every line, and it opens the uploader with Ukrainian already chosen under Language.',
    'Ukrainian and Russian look alike on the page, but they have their own letters and spelling, and the models can slip into Russian forms, as the example below shows. The gap between the two quality levels was large in our test: about 23 wrong words in 100 on Standard against about 7 on High accuracy, so for Ukrainian the choice of quality matters a great deal.',
  ],

  sections: [
    {
      title: 'The letters, apostrophes and names to check',
      bullets: [
        {
          title: 'Ukrainian letters, not Russian ones.',
          text: 'Ukrainian has і, ї, є and ґ, and does not use ы, э, ъ or ё. If one of those four appears in the transcript, Russian spelling has probably crept in, so replay that line. Keep и and і apart too: in one of our test clips High accuracy wrote вигіни for вигини (bends), a one-letter slip.',
        },
        {
          title: 'The apostrophe.',
          text: 'Ukrainian writes an apostrophe inside words such as м’ясо (meat), п’ять (five), сім’я (family) and інтерв’ю. It can be typed as a straight mark, a curly one or a modifier letter. These are different characters, so a search for one may miss the others. Check that one kind is used throughout, and use Find and replace in your editor to unify them.',
        },
        {
          title: 'Names with case endings.',
          text: 'Ukrainian changes the end of a name by case: Київ becomes у Києві (in Kyiv) and до Києва (to Kyiv), and a person you speak to is in the vocative, as in Олено or Андрію. The text carries the form the speaker used, so it will not always match the plain name you put in the vocabulary hint. Check the endings, and the capital letter on every name.',
        },
        {
          title: 'Places, dates and numbers.',
          text: 'Look at place names: the Ukrainian spellings are Харків, Одеса, Львів and Дніпро, not the Russian Харьков, Одесса, Львов and Днепр. Dates are said with the month in the genitive, as in 24 серпня 2026 року, and Ukrainian writes a decimal comma (3,5) and a space between thousands. Numbers may appear in digits or in words, so make them consistent.',
        },
      ],
    },
    {
      title: 'Ukrainian speech, surzhyk and dialects',
      paragraphs: [
        'The standard literary language, heard in news broadcasts, lectures and parliament, is the closest to the clips we tested. Dialect speech, for example from villages in the Carpathians or in Polissia, is further from the standard, and a word with no standard spelling may be written as the nearest standard word, or wrongly.',
        'Many people in Ukraine use both Ukrainian and Russian, and some mix them within one sentence; that mixed speech is often called surzhyk (суржик). With Ukrainian chosen under Language, a stretch spoken in Russian, or a half-Russian word, can come out in Russian spelling or as the nearest Ukrainian-looking guess, so read those passages with the audio beside you. If a whole recording is in Russian, set Language to Russian instead.',
        'Interviews, meetings and lectures are full of names and terms. Put them into the vocabulary hint under More options, spelled the way you want to see them, and the recogniser is more likely to write them your way.',
      ],
    },
    {
      title: 'How accurate is Ukrainian transcription here?',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Ukrainian clips, people reading sentences aloud, on an ordinary computer in October 2026. Standard got about 23 words in 100 wrong, close to one in four, and High accuracy about 7. The browser version uses compact number formats to keep its downloads small, so expect results a little worse than these.',
        'That makes Standard a rough draft that needs correcting throughout: fine for finding the topic or a quote, not for publishing. High accuracy is much closer, and with a clear voice the fixes are usually small: names, numbers and the letters above. Noise, music, several people at once and surzhyk can make both worse; we did not measure those for Ukrainian, so we give no numbers for them.',
      ],
    },
    {
      title: 'What the output looks like, with one real test sentence',
      paragraphs: [
        'Below is one clip from the test, about nine seconds of a sentence read aloud. In English it says that after the accident Gibson was taken to hospital but died soon afterwards. Standard wrote несчастного, a Russian spelling, where Ukrainian has нещасного, split незабаром (soon) into не за баром, wrote досталений for доставлений and the surname as гіпсон, with a small letter and a п for б. High accuracy got every ordinary word right but still wrote Гіпсон for Гібсон. The words are mostly there, and the names need your ear.',
      ],
      bullets: [
        {
          title: 'The sentence that was read.',
          text: 'Після нещасного випадку Гібсон був доставлений в лікарню, але незабаром після цього помер.',
        },
        {
          title: 'What Standard wrote.',
          text: 'Після несчастного випадку гіпсон був досталений в лікарню, але не за баром після цього помер.',
        },
        {
          title: 'What High accuracy wrote.',
          text: 'Після нещасного випадку Гіпсон був доставлений в лікарню, але незабаром після цього помер.',
        },
      ],
    },
  ],

  howTitle: 'How to convert Ukrainian audio to text',
  howToDescription:
    'Add a Ukrainian recording, choose High accuracy, press Transcribe, check the letters, names and Russian passages and download the transcript.',
  steps: [
    {
      title: 'Add your Ukrainian recording',
      text: 'Put the file in the drop box above, or press Choose a file. Phone videos, voice messages saved as audio files and MP3 or M4A recordings all work. The uploader opens with Ukrainian chosen under Language.',
    },
    {
      title: 'Choose High accuracy, then press Transcribe',
      text: 'For Ukrainian, choose High accuracy, or Best accuracy if it is offered: in our test Standard got about three times as many words wrong. Use Standard only for a rough first look. Then press Transcribe.',
      browser: {
        text: 'For Ukrainian, choose High accuracy, or Best accuracy if your device offers it (a choice it cannot run is greyed out, with the reason); each is a larger first-time download. Use Standard only for a rough first look. Then press Transcribe.',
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
      title: 'Check the letters, names and Russian passages, then download',
      text: 'Read the lines marked as unsure, look at і and и, at the apostrophe, at names and at any passage that was spoken in Russian, then download TXT, SRT, VTT, Markdown, JSON or PDF.',
      browser: {
        text: 'Read the lines marked as unsure, look at і and и, at the apostrophe, at names and at any passage that was spoken in Russian, then download TXT, SRT, VTT, Markdown, JSON or PDF. For a PDF, your browser opens its print window: choose Save as PDF there.',
      },
    },
  ],

  formatsTitle: 'Files and downloads for Ukrainian transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. Ukrainian letters, including ґ, є, ї and the apostrophe, are kept in every download; TXT, SRT, VTT and Markdown are saved as UTF-8.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Ukrainian text to read, quote and paste' },
    { name: 'SRT', use: 'Ukrainian subtitles (субтитри) for players and editors' },
    { name: 'VTT', use: 'Ukrainian subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Ukrainian transcripts',
  tips: [
    {
      title: 'Pick Ukrainian instead of auto-detect.',
      text: 'Auto-detect decides from the start of the file, and Ukrainian sits close to Russian, so a clip that opens with a Russian phrase, or with music, can be taken for another language. Choosing Ukrainian by hand avoids that.',
    },
    {
      title: 'Keep High accuracy for text you will use.',
      text: 'Standard is the lighter option and it shows: close to one word in four was wrong on clean speech. Use it for a first look at a long recording, and run the recording again on High accuracy for the text you will use.',
    },
    {
      title: 'Give the hint the plain form of each name.',
      text: 'Add people, towns, firms and technical terms under More options, then check the endings in the text, because speakers use the case forms rather than the plain name.',
    },
    {
      title: 'Check that your font has ґ, є and ї.',
      text: 'A transcript can be right and still look wrong when the font lacks a letter. Some fonts, especially decorative ones for video titles and captions, have the Russian letters but not ґ, є or ї. If you see boxes, change the font before you blame the text.',
    },
  ],

  faqs: [
    {
      question: 'Can I convert Ukrainian audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can transcribe as many Ukrainian recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Ukrainian speech to text?',
      answer:
        'It depends strongly on the quality you choose. On 20 clean clips, Standard got about 23 words in 100 wrong and High accuracy about 7. Noise, dialects, Russian passages and several people at once can make it worse, and names and numbers need the most checking.',
    },
    {
      question: 'What if the speakers mix Ukrainian and Russian?',
      answer:
        'Keep Language on Ukrainian. Passages in Russian, and mixed speech (surzhyk), may be written in Russian spelling or as the nearest Ukrainian word, so listen to them again before you use the text. If the whole recording is in Russian, choose Russian instead.',
    },
    {
      question: 'Can I get English text from Ukrainian audio?',
      answer:
        'Yes. In More options, set Output to Translate to English, and choose Standard or Best accuracy: High accuracy is not trained to translate and may return Ukrainian text. We did not measure translation for Ukrainian, so treat the English as a rough draft and check names, places and numbers against the Ukrainian text.',
    },
    {
      question: 'Can I make Ukrainian subtitles for a YouTube video?',
      answer:
        'Yes. Transcribe the video on High accuracy, correct the text, download SRT or VTT and add that file as the subtitles of your video in YouTube Studio or in your editor. The guide to adding subtitles shows each step.',
    },
  ],

  links: [
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Get an English draft of a Ukrainian interview, talk or video.',
    },
    {
      label: 'Interview transcription',
      path: '/interview-transcription',
      note: 'Turn a Ukrainian interview for a story, a study or a job into text with a time on each line.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put the Ukrainian SRT or VTT file on a video in YouTube, VLC or an editor.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'Ukrainian measured on 20 test clips: 23 wrong words in 100 on Standard and 7 on High accuracy.',
    },
  ],
};
