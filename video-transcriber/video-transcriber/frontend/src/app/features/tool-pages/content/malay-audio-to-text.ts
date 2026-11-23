import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Malay audio to text',
  h1: 'Malay audio to text, Bahasa Melayu with a time on every line',
  lead: 'Turn Bahasa Melayu from a video, a voice message or a meeting recording into Malay text, with a time on every line. Tukar audio kepada teks, free and with no login.',
  browserLead:
    'Turn Bahasa Melayu from a video, a voice message or a meeting recording into Malay text, with a time on every line. Tukar audio kepada teks, free, with no login, and the file never leaves your device.',
  dropKind: 'video',
  dropNoun: 'Malay video or audio',

  whyTitle: 'Malay speech to text, in Rumi spelling',
  why: [
    'Malay, or Bahasa Melayu, is the national language of Malaysia, the official language of Brunei and one of the four official languages of Singapore. People search for transkripsi audio, video kepada teks or suara kepada teks when they need a mesyuarat (meeting), a temu bual (interview), a kuliah (lecture), a ceramah (public talk), a podcast, a YouTube video, or a mesej suara (voice message) from a chat app as text. This page gives you Malay text with a timestamp on every line, and it opens the uploader with Malay already chosen under Language.',
    'Malay is written in Rumi, the plain Latin alphabet. It still needs a read-through: names and titles are easy to get wrong, Malay and Indonesian share many words, and speech in Malaysia often mixes in English. On clean speech, High accuracy got about 9 words in 100 wrong and Standard about 17.',
  ],

  sections: [
    {
      title: 'Spelling, names and numbers to check in Malay text',
      bullets: [
        {
          title: 'Rumi, not Jawi.',
          text: 'The transcript is written in Rumi, the Latin alphabet. Jawi, the Arabic-based script still used for religious texts and on some signs, is not an output option here.',
        },
        {
          title: 'Di as a word and di as a prefix.',
          text: 'Before a place, di is a separate word: di pejabat (at the office). On a verb it is joined: dibuka (was opened). A space in the wrong place changes how a sentence reads.',
        },
        {
          title: 'Doubled words.',
          text: 'Malay makes plurals and other meanings by saying a word twice, and the standard spelling joins the pair with a hyphen: buku-buku (books). Check that each pair keeps its hyphen.',
        },
        {
          title: 'Malaysian and Indonesian forms.',
          text: 'Malaysian Malay has percuma (free), kedai (shop) and loanwords such as universiti and kualiti; Indonesian has gratis, toko, universitas and kualitas. If an Indonesian form turns up in Malaysian speech, edit the line.',
        },
        {
          title: 'Titles and names.',
          text: 'Check titles and name forms against a written source, because the audio only gives the sound: Datuk Seri, Tan Sri, Haji, bin or binti (son or daughter of) in Malay names, and a/l or a/p in many Indian Malaysian names.',
        },
        {
          title: 'Numbers, money and dates.',
          text: 'Malaysia writes the day first, so 5/3/2026 is 5 March, and its month names include Mac (March) and Ogos (August). Money is usually written with RM in front, and a spoken telephone number usually comes digit by digit, with kosong for 0. A number can be written as digits or as words, so check every figure against the audio; in one test clip both models wrote 25 hingga 30 tahun (25 to 30 years) in digits, as in the reference.',
        },
      ],
    },
    {
      title: 'Malay speech styles, dialects and mixed languages',
      paragraphs: [
        'Standard Malay, as heard in news, lectures and school lessons, gives the cleanest transcripts. Everyday speech uses short forms: tak for tidak (not), nak for hendak or mahu (want to), dah for sudah (already), je for sahaja (only). The recogniser may write what it hears or the long form, so choose one style and edit the rest.',
        'Local speech can be far from the standard. Kelantan, Terengganu, Kedah, Sabah and Sarawak each have their own words and sounds, and Brunei has its own local Malay too. A recording in a strong local dialect will have more mistakes than our test suggests, so keep Language on Malay and read the lines marked as unsure.',
        'In Malaysia and Singapore people move between Malay and English, and sometimes Mandarin, Cantonese, Hokkien or Tamil, inside one sentence; in Malaysia the Malay and English mixture is often called bahasa rojak. With Language set to Malay, English words can come out in English spelling or in a Malay spelling that follows the sound, so check them, product and company names especially. A whole passage in another language is better cut out of the recording and transcribed separately with the right language chosen.',
      ],
    },
    {
      title: 'How accurate is Malay transcription here?',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Malay clips, people reading sentences aloud. Standard got about 17 words in 100 wrong, roughly one word in six, and High accuracy about 9, roughly one in eleven. In a text of 1,000 words that is about 170 words to fix with Standard and about 90 with High accuracy.',
        'Twenty clips is a small test, the clips were read aloud in a quiet setting, and everyday talk with slang, dialect or overlapping speakers will do worse. The test ran on an ordinary computer on 28 October 2026, and the browser version of each model uses compact number formats, so real results may be slightly worse. We did not measure Malay voice messages, phone calls, noisy rooms or Best accuracy. For anything you will quote, publish or turn into subtitles, choose High accuracy; Standard is fair for a first look at a clear recording.',
      ],
    },
    {
      title: 'What a Malay transcript looks like, on one real clip',
      paragraphs: [
        'This is one of the 20 test clips, a sentence of about 7 seconds that a speaker read aloud, with what each model wrote. It has a foreign name in it, and that is where both models slipped.',
      ],
      bullets: [
        {
          title: 'Read aloud.',
          text: 'Namun Zon Schengen, berfungsi agak seperti satu negara dalam hal ini. In English: however, the Schengen Zone works rather like one country in this respect.',
        },
        {
          title: 'Standard wrote.',
          text: 'Namun zon segan berfungsi agak seperti satu negara dalam hal ini. Every other word is right, though the comma and the capital Z are gone. Schengen became segan (reluctant), an ordinary Malay word, so the line reads smoothly and is wrong.',
        },
        {
          title: 'High accuracy wrote.',
          text: 'Namun, Zonschugen berfungsi agak seperti satu negara dalam hal ini. The comma has moved and every other word is right, but the name is wrong in a different way: Zon and Schengen are run together as Zonschugen. Type a name like this into the vocabulary hint, and check it either way.',
        },
      ],
    },
  ],

  howTitle: 'How to convert Malay audio to text',
  howToDescription:
    'Add a Malay recording, choose the quality, press Transcribe, check names, titles and figures and download the transcript.',
  steps: [
    {
      title: 'Add your Malay recording',
      text: 'Put the file in the drop box above, or press Choose a file. A phone video, a saved voice message or an MP3 or M4A recording all work. The uploader opens with Malay chosen under Language.',
    },
    {
      title: 'Choose the quality, then press Transcribe',
      text: 'For interviews, lectures and anything you will publish, choose High accuracy or Best accuracy; it is slower and makes fewer mistakes. Standard is enough for a quick look at clear speech. Then press Transcribe.',
      browser: {
        text: 'For interviews, lectures and anything you will publish, choose High accuracy or Best accuracy if your device offers them (a choice it cannot run is greyed out, with the reason); each is a larger first-time download. Standard is enough for a quick look at clear speech. Then press Transcribe.',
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
      title: 'Check names, titles and figures, then download',
      text: 'Read the lines marked as unsure, then check names, titles, amounts, dates and the spacing of di against the audio. Edit any wrong line, then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Malay transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. Malay is written in plain Latin letters and saved as UTF-8 in every download, so the files open everywhere.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Malay text to read, quote and paste' },
    { name: 'SRT', use: 'Malay subtitles (sari kata) for players and editors' },
    { name: 'VTT', use: 'Malay subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Malay transcripts',
  tips: [
    {
      title: 'Choose Malay, not Indonesian.',
      text: 'The two languages are close, so with Auto-detect a recording can be taken for the wrong one. Keep Language on Malay for speech from Malaysia, Brunei or Singapore.',
    },
    {
      title: 'Use High accuracy for anything you will keep.',
      text: 'In our test Standard got about 17 words in 100 wrong and High accuracy about 9, so about 8 fewer words to correct in every 100. For an interview, a speech or a set of subtitles, the slower, larger model is worth it.',
    },
    {
      title: 'Give the vocabulary hint every name and title.',
      text: 'People, places, companies and titles such as Datuk Seri or Tan Sri are more likely to be spelled as you wrote them when they are in the vocabulary hint under More options.',
    },
    {
      title: 'Test Malay subtitles on screen.',
      text: 'Prefixes and endings make Malay words long, as in memperkenalkan (to introduce). Load the SRT in your player or editor and split any line that fills too much of the screen.',
    },
  ],

  faqs: [
    {
      question: 'Can I convert Malay audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can transcribe as many Malay recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Malay speech to text?',
      answer:
        'On 20 clean clips, High accuracy got about 9 words in 100 wrong and Standard about 17. Noise, strong local dialect, mixed languages and names make it worse, and we did not measure voice messages or phone calls.',
    },
    {
      question: 'Should I choose Malay or Indonesian for my recording?',
      answer:
        'They are separate choices in the language list, with different words and spelling. Choose Malay for speech from Malaysia, Brunei or Singapore, and Indonesian for speech from Indonesia.',
    },
    {
      question: 'Can I get English text from Malay audio?',
      answer:
        'Yes. In More options, set Output to Translate to English. The translation is automatic and we did not measure its quality for Malay, so read it before you use it, especially for names and numbers.',
    },
    {
      question: 'Can I make Malay subtitles for a video?',
      answer:
        'Yes. Transcribe the video, correct the text, download SRT or VTT and add that file as the subtitles of your video in YouTube Studio, VLC or your editor. The guide to adding subtitles shows each step.',
    },
  ],

  links: [
    {
      label: 'Indonesian audio to text',
      path: '/indonesian-audio-to-text',
      note: 'Use this page for speech from Indonesia, which is close to Malay but has its own words and spelling.',
    },
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Get an English draft of a Malay talk, interview or meeting.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put the Malay SRT or VTT file on a video in YouTube, VLC or an editor.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'Malay measured on 20 test clips: 17 wrong words in 100 on Standard and 9 on High accuracy.',
    },
  ],
};
