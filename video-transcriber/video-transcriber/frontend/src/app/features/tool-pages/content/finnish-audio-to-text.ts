import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Finnish audio to text',
  h1: 'Finnish audio to text, with ä, ö and long word endings',
  lead: 'Turn Finnish speech from a video, a voice message or a recording into text with ä and ö in place and a time on each line. Ääni tekstiksi, free and with no login.',
  browserLead:
    'Turn Finnish speech from a video, a voice message or a recording into text with ä and ö in place and a time on each line. Ääni tekstiksi, free, with no login, and the file never leaves your device.',
  dropKind: 'video',
  dropNoun: 'Finnish video or audio',

  whyTitle: 'Finnish speech to text, with the endings Finnish needs',
  why: [
    'Finnish is spoken by about five million people, most of them in Finland, and by Finnish communities in Sweden and elsewhere. People search for puheesta tekstiksi, litterointi (typing out a recording) or videosta tekstiksi when they need a luento (lecture), a kokous (meeting), a haastattelu (interview), a podcast or an ääniviesti (voice message) as text. This page gives you Finnish text with a timestamp on every line, and it opens the uploader with Finnish already chosen under Language.',
    'Finnish is written very nearly as it is pronounced, so the traps are not odd spellings but length and endings: a doubled letter, a different ending on the right word, a missing pair of dots. In our test the larger model got about 6 words in 100 wrong on clear speech, which is good, and the smaller one about 18, which is not.',
  ],

  sections: [
    {
      title: 'Doubled letters, dots and endings to check',
      bullets: [
        {
          title: 'Doubled letters.',
          text: 'Length changes the word: tuli (fire, or came), tuuli (wind) and tulli (customs), or muta (mud) and mutta (but). If a word looks odd, replay the timestamped line before you correct it.',
        },
        {
          title: 'Two dots.',
          text: 'ä and ö are letters of their own: sade is rain and säde is a ray. Endings take a or ä to match the word, so it is talossa (in the house) but kylässä (in the village). Dots are easy to overlook, so read the endings with care.',
        },
        {
          title: 'Endings carry the grammar.',
          text: 'Finnish adds endings where English uses small words such as in, to or with, and has fifteen cases by the usual count. One changed ending changes the meaning: in one of our test clips the speaker said Ajattele (think, as a command) and the smaller model wrote Ajattelen (I think).',
        },
        {
          title: 'Compound words.',
          text: 'Finnish joins words into one: jääkaappi (fridge) is ice plus cabinet, and a hyphen appears where the same vowel meets on both sides, as in maa-alue (land area). Check long words in names, course titles and technical texts: a compound can be split in two, or two words joined.',
        },
        {
          title: 'Names and abbreviations.',
          text: 'Names change inside as well as at the end: Helsinki becomes Helsingissä (in Helsinki) and Turku becomes Turussa. An abbreviation takes its ending after a colon, as in EU:ssa (in the EU). Months, weekdays and languages are written in lower case, so a capital in mid-sentence is worth a second look.',
        },
        {
          title: 'Numbers, dates and times.',
          text: 'A date is written 23.11.2026 or 23. marraskuuta 2026, decimals take a comma (3,5), thousands a space (12 000), and a time is often klo 14.30. Spoken times can mislead: puoli kolme is half past two. Check every figure.',
        },
      ],
    },
    {
      title: 'Spoken Finnish, dialects and names',
      paragraphs: [
        'Finnish speech and Finnish writing can be far apart. In puhekieli, the everyday spoken language, people say mä oon for minä olen (I am), sä for sinä, se for hän (he or she) and tää for tämä (this). News readers, formal speeches and many lectures stay close to the written form; a chat between friends does not. The transcript may follow either, so read a few lines early. Minutes (pöytäkirja) and formal subtitles usually want the written form; a word-for-word interview wants what was said.',
        'Regional dialects, such as Savo or Ostrobothnian, and Helsinki slang (stadin slangi) change words as well as sound, so strong dialect is likely to leave more gaps. Finland has two national languages, so a recording can also hold Swedish names or whole passages; many towns have a Swedish name too, such as Åbo for Turku. Keep the language on Finnish and check those passages, or choose Swedish if the whole recording is in Swedish.',
      ],
    },
    {
      title: 'How accurate is Finnish transcription here?',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Finnish clips, people reading sentences aloud. Standard got about 18 words in 100 wrong, roughly one in six, and High accuracy about 6, so the larger model made about a third as many mistakes. A word with a wrong ending counts as wrong even when the stem is right.',
        'Three limits. The clips were written sentences read in a quiet place, so everyday talk with puhekieli, dialect and people speaking over each other is likely to do worse. We did not run the phone-quality test for Finnish, and Best accuracy is not part of this test. The browser version of each model also uses compact number formats to keep the download small, which usually costs a little accuracy, so expect slightly worse than these numbers.',
        'So choose High accuracy for Finnish, above all for voice messages, calls and noisy rooms: in most of the 16 languages where we ran the phone-quality test, the smaller model lost more than the larger one. Standard is lighter and fine for a rough draft of a clear recording.',
      ],
    },
    {
      title: 'One Finnish sentence, as each quality wrote it',
      paragraphs: [
        'One real clip from our test, about 7 seconds long. It means roughly: so the pencil was a good friend to many when it came onto the market. In the Standard line three of the eight words differ: Lyykynä has lost letters from lyijykynä (pencil) and gained a capital, hyvää has the ending of a different case, and tullessa has lost the -an of tullessaan. High accuracy matches the reference exactly. In your transcript each sentence is a line with its start time, and doubtful lines are marked; this shows only the wording.',
      ],
      bullets: [
        {
          title: 'What was said.',
          text: 'Niinpä lyijykynä olikin monille hyvä ystävä markkinoille tullessaan.',
        },
        {
          title: 'What Standard wrote.',
          text: 'Niinpä Lyykynä olikin monille hyvää ystävä markkinoille tullessa.',
        },
        {
          title: 'What High accuracy wrote.',
          text: 'Niinpä lyijykynä olikin monille hyvä ystävä markkinoille tullessaan.',
        },
      ],
    },
  ],

  howTitle: 'How to convert Finnish audio to text',
  howToDescription:
    'Add a Finnish recording, choose High accuracy, press Transcribe, check the endings, doubled letters and names and download the transcript.',
  steps: [
    {
      title: 'Add your Finnish recording',
      text: 'Put the file in the drop box above, or press Choose a file. Phone videos, WhatsApp voice messages and MP3 or M4A recordings all work. The uploader opens with Finnish chosen under Language.',
    },
    {
      title: 'Choose the quality, then press Transcribe',
      text: 'For Finnish, High accuracy is the better choice: in our test it made about a third as many mistakes as Standard. Standard is lighter, for a rough draft of a clear recording. Then press Transcribe.',
      browser: {
        text: 'For Finnish, High accuracy is the better choice: in our test it made about a third as many mistakes as Standard. Standard is lighter, for a rough draft of a clear recording. A choice your device cannot run is greyed out, with the reason, and each larger one is a bigger first-time download. Then press Transcribe.',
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
      title: 'Check the endings and names, then download',
      text: 'Read the lines marked as unsure, look at doubled letters, at ä and ö, at endings on names and at numbers, then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Finnish transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. The letters ä, ö and å are kept in every download, saved as UTF-8.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Finnish text to read, quote and paste' },
    { name: 'SRT', use: 'Finnish subtitles (tekstitys) for players and editors' },
    { name: 'VTT', use: 'Finnish subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Finnish transcripts',
  tips: [
    {
      title: 'Choose Finnish yourself.',
      text: 'Auto-detect decides from the start of the file. A recording that opens with music, an English greeting or a Swedish announcement can be taken for another language. Setting Finnish avoids that.',
    },
    {
      title: 'Use High accuracy, then read the endings.',
      text: 'The longer wait means much less correcting afterwards. Still read the endings once: a word with the wrong ending, such as hyvää for hyvä, is still a real Finnish word and does not stand out.',
    },
    {
      title: 'Give the vocabulary hint the plain forms of names.',
      text: 'Put Turku, Tampere, the name of a firm or a course title into the hint under More options, spelled as you want it. Then check forms such as Turussa and Tampereella yourself.',
    },
    {
      title: 'Decide between written and spoken Finnish.',
      text: 'If the recording is a chat in puhekieli, decide whether the text should say mä oon or minä olen, then edit the lines to match. One choice all the way through reads better than a mixture.',
    },
  ],

  faqs: [
    {
      question: 'Can I convert Finnish audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can transcribe as many Finnish recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Finnish speech to text?',
      answer:
        'Good on High accuracy, weaker on Standard. On 20 clean clips, Standard got about 18 words in 100 wrong and High accuracy about 6. Dialect, noise and everyday puhekieli can make it worse, and endings, names and numbers need the most checking.',
    },
    {
      question: 'Does it write ä, ö and long Finnish words correctly?',
      answer:
        'Yes, ä, ö and å are in the transcript. In one sample clip both qualities wrote the long compounds hiihtoreittiä (ski trail) and vaellusreittinä (hiking trail) correctly, but in another the smaller model lost letters from lyijykynä (pencil) and wrote hyvää where hyvä was said. Check important lines against the audio.',
    },
    {
      question: 'Can I get English text from Finnish audio?',
      answer:
        'Yes. Under More options, set Output to Translate to English. It is an automatic translation, so read it before you rely on it, above all names, numbers and any place where an ending changes the meaning.',
    },
    {
      question: 'Can I make Finnish subtitles for a video?',
      answer:
        'Yes. Transcribe the video, correct the text, then download SRT or VTT and add the file as the subtitles of your video in YouTube Studio or in your editor. Finnish words are long, so check that each line fits on the screen before you export.',
    },
  ],

  links: [
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Get an English draft of a Finnish lecture, interview or meeting.',
    },
    {
      label: 'Research interview transcription',
      path: '/research-interview-transcription',
      note: 'Turn a Finnish interview for a thesis or a study into a litterointi with times.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put the Finnish SRT or VTT file on a video in YouTube, VLC or an editor.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'Finnish measured on 20 test clips: about 18 wrong words in 100 on Standard and about 6 on High accuracy.',
    },
  ],
};
