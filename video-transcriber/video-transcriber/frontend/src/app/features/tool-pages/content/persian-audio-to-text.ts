import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Persian audio to text',
  h1: 'Persian audio to text, written right to left with timestamps',
  lead: 'Turn Persian (Farsi) speech from a video, a voice message or a lecture into text in Persian script, with a time on every line. Free Persian speech to text (تبدیل صدا به متن), with no login.',
  browserLead:
    'Turn Persian (Farsi) speech from a video, a voice message or a lecture into text in Persian script, with a time on every line. Free Persian speech to text (تبدیل صدا به متن), with no login, and the file never leaves your device.',
  dropKind: 'video',
  dropNoun: 'Persian video or audio',

  whyTitle: 'Persian speech, written down in Persian script',
  why: [
    'Persian is the official language of Iran, where tens of millions of people speak it. People turn Persian audio into text for lectures (سخنرانی), interviews (مصاحبه), meetings (جلسه), podcasts, news, family voice messages (پیام صوتی) and videos, and the search comes in several wordings, such as تبدیل صوت به متن (“audio to text”), تبدیل ویدیو به متن (“video to text”) or زیرنویس (“subtitles”).',
    'The numbers for Persian are modest, so here is what to expect. In our test Standard got about half of the words wrong and High accuracy a little over one in five, so choose High accuracy and read the result with the audio, as a draft.',
  ],

  sections: [
    {
      title: 'Half-spaces, letters and numbers in Persian text',
      bullets: [
        {
          title: 'The half-space.',
          text: 'Persian keeps plural endings, verb prefixes and many compound words apart with an invisible half-space (nim-fasele in Persian), as in the plural کتاب‌ها (“books”) and the verb می‌خواهم (“I want”). A recogniser may write that gap as a half-space, an ordinary space or nothing. All three can be read, but a search for one will not find the others, so choose one style when you edit.',
        },
        {
          title: 'Persian letters, not Arabic ones.',
          text: 'The Persian alphabet is the Arabic one plus four letters of its own (پ چ ژ گ), and it has its own ی and ک where an Arabic keyboard types ي and ك. Software that holds the Arabic forms will not match them.',
        },
        {
          title: 'Digits and dates.',
          text: 'Numbers may come out as Western digits (123), Persian digits (۱۲۳, whose 4, 5 and 6 differ from the Arabic-Indic ones) or words, so pick one style and check every figure against the audio. In Iran the official calendar is the Solar Hijri one, in which most of 2026 is the year 1405, so a year in the speech may not be the one you expect. The transcript does not convert between calendars.',
        },
        {
          title: 'Spelling by sound.',
          text: 'Persian borrowed many Arabic words with their spelling, so several letters now sound the same: four are all read as z, three as s, two as t and two as h.',
        },
      ],
    },
    {
      title: 'Formal Persian, everyday speech and nearby varieties',
      bullets: [
        {
          title: 'Formal and spoken Persian.',
          text: 'Spoken Persian differs from the written language in many common words and verb endings: the written می‌خواهم (“I want”) is spoken می‌خوام, and the written خانه (“house”) is spoken خونه. A recogniser may write speech as it sounds, as a careful writer would, or both in one file. Choose one spelling and make the file match with search and replace.',
        },
        {
          title: 'Tehran speech and other languages.',
          text: 'The usual spoken standard in Iranian broadcasting is the speech of Tehran. We did not measure regional accents, so expect to correct more on speech from other cities and regions. If a speaker switches into Azerbaijani, Kurdish or another language of Iran, that passage can come out as gaps or odd words.',
        },
        {
          title: 'Dari and Tajik.',
          text: 'Dari, the Persian of Afghanistan, and Tajik, the Persian of Tajikistan, are other forms of Persian, with their own pronunciation and some different words. Our test clips were Iranian Persian, so we have no numbers for either. Dari uses the same script and may work with Persian chosen. Tajik is normally written in Cyrillic, which this page does not produce.',
        },
      ],
    },
    {
      title: 'What a Persian transcript looks like',
      paragraphs: [
        'Here is one real clip from our test, a person reading a sentence aloud for about 10 seconds. It means “Television reports indicate that there is white smoke above the factory”. The three lines below are what the speaker read, what Standard wrote and what High accuracy wrote. In the first two words Standard has a letter too many and a letter missing, and it joins the plural ending on with no half-space. High accuracy spells both words correctly, with an ordinary space where the half-space belongs. Our scoring treated a half-space and an ordinary space alike, so that was not counted as a mistake.',
        'This is a single clip, so it shows kinds of difference, not how often they happen. The final full stop is left off each line so that it does not jump to the wrong end.',
      ],
      bullets: [
        {
          title: 'What the speaker read.',
          text: 'گزارش‌های تلویزیونی حاکی از وجود دود سفید بر فراز کارخانه است',
        },
        {
          title: 'Standard wrote.',
          text: 'گوزارشهای تلوزیونی حاکی از وجود دود سفید بر فراز کارخانه است',
        },
        {
          title: 'High accuracy wrote.',
          text: 'گزارش های تلویزیونی حاکی از وجود دود سفید بر فراز کارخانه است',
        },
      ],
    },
    {
      title: 'How accurate is Persian transcription here?',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Persian clips, people reading sentences aloud in Iranian Persian. Standard got about 51 words in 100 wrong, about one word in two. High accuracy got a little over 20, about one in five. So for Persian, Standard is only a rough look at the topic; use High accuracy for anything you want to read, and correct it before you quote or publish it.',
        'Twenty clips is a small test. In the scoring, punctuation was ignored and a half-space and an ordinary space were treated alike, so a word with a half-space counted as two words, and joining its parts into one word counted as a mistake. We ran the test in October 2026 on an ordinary computer, and the browser versions of the models are stored in a compact number format to keep the download small, so real results may be slightly worse. We did not measure Best accuracy. Voice messages, phone calls and noisy rooms were not measured either, so expect more mistakes there.',
      ],
    },
  ],

  howTitle: 'How to convert Persian audio to text',
  howToDescription:
    'Add a Persian recording, choose High accuracy, press Transcribe, check the spaces inside words and the names, and download the transcript.',
  steps: [
    {
      title: 'Add your Persian recording',
      text: 'Put the file in the drop box above, or press Choose a file. Phone videos, voice messages and MP3 or M4A recordings all work. The uploader opens with Persian chosen under Language.',
    },
    {
      title: 'Choose High accuracy, then press Transcribe',
      text: 'Use High accuracy for anything beyond a quick look, and expect to correct the result by hand; Standard is only for a rough idea of the topic. Then press Transcribe.',
      browser: {
        text: 'Use High accuracy for anything beyond a quick look, and expect to correct the result by hand; Standard is only for a rough idea of the topic. Best accuracy is also there, though we did not measure it. A choice your device cannot run is greyed out, with the reason, and each larger one is a bigger first-time download. Then press Transcribe.',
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
      title: 'Check the text, then download',
      text: 'Read the lines marked as unsure, look at spaces inside words, names and numbers, then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Persian transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. Persian letters and half-spaces are kept in every text download, saved as UTF-8.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Persian text to read, quote and paste' },
    { name: 'SRT', use: 'Persian subtitles for players and editors' },
    { name: 'VTT', use: 'Persian subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Persian transcripts',
  tips: [
    {
      title: 'Set the language to Persian.',
      text: 'Persian, Arabic, Urdu and Pashto are all written in forms of the Arabic script, and Auto-detect decides from the first seconds. A recording that opens with music, an English phrase or an Arabic greeting can be taken for another language.',
    },
    {
      title: 'Choose High accuracy, not Standard.',
      text: 'In our test Standard got about 51 words in 100 wrong and High accuracy a little over 20, less than half as many. The larger model is slower, and for Persian the wait is worth it.',
    },
    {
      title: 'Spell the names for the recogniser.',
      text: 'Under More options, type names, places and terms, English ones included, into the vocabulary hint, spelled the way you want them. Foreign words can come out in Persian or Latin letters, and the hint makes your spelling more likely.',
    },
    {
      title: 'Saving Persian text and subtitles.',
      text: 'TXT, SRT, VTT and Markdown are saved as UTF-8, so Persian opens correctly in modern editors and video apps, and the half-spaces stay in the text. If a player shows a full stop on the wrong side of a right-to-left line, correct it in a subtitle editor.',
      browser: {
        text: 'TXT, SRT, VTT and Markdown are saved as UTF-8, so Persian opens correctly in modern editors and video apps, and the half-spaces stay in the text. If a player shows a full stop on the wrong side of a right-to-left line, correct it in a subtitle editor. For a PDF of Persian text, your browser opens its print window, where you choose Save as PDF.',
      },
    },
  ],

  faqs: [
    {
      question: 'Can I convert Persian audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can transcribe as many Persian recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Persian speech to text?',
      answer:
        'Good enough for a draft on High accuracy, and weak on Standard. On 20 clean clips of Iranian Persian, High accuracy got a little over 20 words in 100 wrong and Standard about 51. We did not test noise, regional accents or Dari, so expect more mistakes there.',
    },
    {
      question: 'Why does a Persian word sometimes come out with a space in the middle?',
      answer:
        'Many Persian words have a half-space, an invisible character that stops two letters joining without the width of a space. The recogniser may write an ordinary space or join the parts instead. The text is still readable, but a search treats the three forms as different, so pick one style and fix the rest with search and replace.',
    },
    {
      question: 'Can I get English text from Persian audio?',
      answer:
        'Yes. In More options, set Output to Translate to English. The translation is automatic and we did not measure how good it is for Persian, so read it before you use it, especially names, numbers and dates.',
    },
    {
      question: 'Can I make Persian subtitles for a video?',
      answer:
        'Yes. Transcribe the video, correct the text, download SRT or VTT and add that file as the subtitles in YouTube Studio or in your editor. The guide to adding subtitles shows each step.',
    },
  ],

  links: [
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Get an English draft of a Persian interview, talk or video.',
    },
    {
      label: 'Lecture recording to text',
      path: '/lecture-to-text',
      note: 'Turn a Persian lecture or talk into text with a time on each line.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put the Persian SRT or VTT file on a video in YouTube, VLC or an editor.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'See how the two models compare across languages, to read beside the Persian numbers on this page.',
    },
  ],
};
