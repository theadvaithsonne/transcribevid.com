import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Czech audio to text',
  h1: 'Czech audio to text, with háčky, čárky and timestamps',
  lead: 'Turn Czech speech from a video, a voice message or a lecture into text that keeps its háčky and čárky, with a time on each line. Převod audia na text, free and with no login.',
  browserLead:
    'Turn Czech speech from a video, a voice message or a lecture into text that keeps its háčky and čárky, with a time on each line. Převod audia na text, free, with no login, and the file never leaves your device.',
  dropKind: 'video',
  dropNoun: 'Czech video or audio',

  whyTitle: 'Czech speech to text, written with its háčky and čárky',
  why: [
    'Czech is the language of about ten million people, most of them in Czechia, and of Czech communities abroad. People look for a transcript of a přednáška (lecture), a porada (meeting), a rozhovor (interview), a podcast, a YouTube video or a hlasová zpráva (voice message), as text or as titulky (subtitles). This page gives you Czech text with a timestamp on every line, and it opens the uploader with Czech already chosen under Language.',
    'For Czech the quality you choose matters a great deal. In our test the larger model got about 11 words in 100 wrong on clean speech and the smaller one about 36. So treat Standard as a rough first look, and use High accuracy for a text you want to keep.',
  ],

  sections: [
    {
      title: 'Marks, endings and spellings to check',
      bullets: [
        {
          title: 'Háčky, čárky and the ring.',
          text: 'Czech puts a caron (háček) on č, š, ž, ř, ě, ň, ť and ď, an acute accent (čárka) on á, é, í, ó, ú and ý, and a ring on ů. One mark can be the whole difference between two words: byt is a flat and být is to be, dal is gave and dál is further. The transcript carries all the marks; check words that could be read two ways.',
        },
        {
          title: 'i or y, ú or ů.',
          text: 'After many consonants Czech writes i or y with the same sound, so only the word decides the spelling. Bít (to hit) and být (to be) are said alike, and so are mít (to have) and mýt (to wash). Likewise ú and ů sound the same: ú usually starts a word and ů sits inside it, as in úřad (office) and dům (house). The recogniser must guess from context.',
        },
        {
          title: 'Endings on names and places.',
          text: 'Czech changes the end of a word with its job in the sentence, and names change too: Praha becomes Prahy, Praze or Prahou, and Brno becomes Brna, Brnu or Brně. One name can appear in several forms in a transcript, which is correct Czech, but a search for the plain name will miss the others. A woman’s surname usually ends in -ová, as in Novák and Nováková.',
        },
        {
          title: 'Words joined or split.',
          text: 'The same letters can be one word or two. Proto (that is why) and pro to (for that) are both real Czech. In one of our test clips, proher (of defeats) came out as two words, pro her, on both qualities, and each word exists, so a spell-checker passes it. It still flags invented words, so run one, then read for sense.',
        },
        {
          title: 'Numbers, dates and money.',
          text: 'Czech writes a decimal comma (3,5), a space in thousands (1 500) and a full stop after a day, with the month in the genitive: 23. listopadu 2026. Prices are usually written 1 500 Kč. A spoken number can come back as digits or words, so check dates, prices and phone numbers.',
        },
      ],
    },
    {
      title: 'Everyday Czech, regions and mixed speech',
      paragraphs: [
        'Czech has a written standard (spisovná čeština), used in news, lectures and formal talks, and a common spoken Czech (obecná čeština) that many people in Bohemia use: dobrej for dobrý (good), mlíko for mléko (milk), vokno for okno (window). Moravia and Silesia have their own regional speech as well. The recogniser may write such words as they sound or in the standard form, and one transcript can mix the two, so decide which you want before you correct.',
        'A recording that mixes Czech with Slovak, or switches to English for a sentence, is likely to be harder than one in a single language, so expect odd text where the language changes.',
      ],
    },
    {
      title: 'How accurate is Czech transcription here?',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Czech clips, people reading sentences aloud. Standard got about 36 words in 100 wrong, more than one in three, and High accuracy about 11, roughly one in nine. The larger model made about a third of the errors.',
        'A word counts as wrong when a single letter differs, so a missing háček or a wrong ending counts like a different word. The clips were recorded on 28 October 2026 on an ordinary computer, and the browser versions of the models use compact number formats, so real results may be slightly worse. We did not test Czech on voice-note or noisy audio, or Best accuracy. In the languages we did test with voice notes, the larger model lost much less than the smaller one, so for a call or a phone video, choose High accuracy.',
      ],
    },
    {
      title: 'One Czech sentence, as each quality wrote it',
      paragraphs: [
        'This is a real clip from our test, about nine seconds long, with what each quality wrote exactly as it came out. By our count Standard got 4 of the 15 words wrong and High accuracy 2.',
        'Both went wrong on the foreign name: Danielle Lantagne became Daniel Latakne on Standard and Daniel Latagne on High accuracy. Standard also wrote uvidla (saw) for uvedla (said), and prvěpodobně, which is not a Czech word, for pravděpodobně (probably). Every other háček, čárka and ring was right in both. The commas differ from the reference; our scoring ignores punctuation, but Czech comma rules are strict, so read them.',
      ],
      bullets: [
        {
          title: 'What was said.',
          text: 'Danielle Lantagne, expertka OSN na toto onemocnění, uvedla, že epidemie byla pravděpodobně způsobena mírovými jednotkami.',
        },
        {
          title: 'What Standard wrote.',
          text: 'Daniel Latakne, expertka OSN na toto onemocnění uvidla, že epidemie byla prvěpodobně způsobena mírovými jednotkami.',
        },
        {
          title: 'What High accuracy wrote.',
          text: 'Daniel Latagne, expertka OSN, na toto onemocnění uvedla, že epidemie byla pravděpodobně způsobena mírovými jednotkami.',
        },
      ],
    },
  ],

  howTitle: 'How to convert Czech audio to text',
  howToDescription:
    'Add a Czech recording, choose High accuracy, press Transcribe, check the marks, names and numbers and download the transcript.',
  steps: [
    {
      title: 'Add your Czech recording',
      text: 'Drop the file into the box above, or press Choose a file. Phone videos, voice messages and MP3 or M4A files all work. The uploader opens with Czech chosen under Language.',
    },
    {
      title: 'Choose High accuracy, then press Transcribe',
      text: 'For Czech, choose High accuracy: it is slower, but in our test it made about a third of the errors of Standard. Then press Transcribe.',
      browser: {
        text: 'For Czech, choose High accuracy: it is slower, but in our test it made about a third of the errors of Standard. Your device may grey a choice out, with the reason, when it cannot run it, and each larger choice is a bigger first-time download. Then press Transcribe.',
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
      title: 'Check the marks, names and numbers, then download',
      text: 'Read the lines marked as unsure, look at háčky and čárky, name endings, commas and numbers, then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Czech transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. Every háček, čárka and ring is kept in every download, saved as UTF-8.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Czech text to read, quote and paste' },
    { name: 'SRT', use: 'Czech subtitles (titulky) for players and editors' },
    { name: 'VTT', use: 'Czech subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Czech transcripts',
  tips: [
    {
      title: 'Tell the recogniser it is Czech.',
      text: 'Automatic detection decides from the start of the file, and a clip that opens with music, an English line or a Slovak speaker can be taken for another language. Choosing Czech yourself removes that guess.',
    },
    {
      title: 'Spend the extra minutes on High accuracy.',
      text: 'The gap in our test was large: about 36 wrong words in 100 on Standard and about 11 on High accuracy. Eleven in 100 can be corrected while you listen; 36 is close to a rewrite.',
    },
    {
      title: 'Put names in their plain form in the vocabulary hint.',
      text: 'Add people, firms, places and terms, such as Dvořák, Plzeň or your company, to the hint under More options, spelled as you want them. A foreign name, like the one in the example above, is where it is most likely to help, though we did not measure it. The hint is for spelling; the endings, as in v Plzni or do Plzně, are yours to check.',
    },
    {
      title: 'Watch the ends of subtitle lines.',
      text: 'Czech typesetting convention keeps a one-letter word such as v, s, z, k, o, u, a or i from ending a line. Open the SRT in the player you will use and fix any line that ends on one of them.',
    },
  ],

  faqs: [
    {
      question: 'Can I convert Czech audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can transcribe as many Czech recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Czech speech to text?',
      answer:
        'It depends on the quality. On 20 clean clips, Standard got about 36 words in 100 wrong and High accuracy about 11. Relaxed speech, names and numbers can do worse, so choose High accuracy and read along while you listen.',
    },
    {
      question: 'Does it write háčky, čárky and ů correctly?',
      answer:
        'Yes, Czech text comes out with its háčky, čárky and rings. It can still choose the wrong word where two sound alike, such as být and bít, or differ only by a mark, such as dal and dál, so check those against the audio.',
    },
    {
      question: 'Can I get English text from Czech audio?',
      answer:
        'Yes. In More options, set Output to Translate to English. We have not measured the translation separately, so read it before you use it, especially for names and numbers.',
    },
    {
      question: 'Can I make Czech subtitles for a YouTube video or a film?',
      answer:
        'Yes. Transcribe the recording, correct the text, download SRT or VTT and add it as the titulky of your video in YouTube Studio, a player or your editor. The guide to adding subtitles shows each step.',
    },
  ],

  links: [
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Get an English draft of a Czech lecture, interview or video.',
    },
    {
      label: 'Meeting recording to text',
      path: '/meeting-recording-to-text',
      note: 'Turn a Czech meeting or call recording into text with a time on each line.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put the Czech SRT or VTT file on a video in YouTube, VLC or an editor.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'How the test behind the Czech numbers works, and how 16 other languages did.',
    },
  ],
};
