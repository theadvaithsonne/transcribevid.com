import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Polish audio to text',
  h1: 'Polish audio to text, with ą, ć, ę, ł, ń, ó, ś, ź and ż',
  lead: 'Turn Polish speech from a video, a voice message or a recording into text with every special letter in place and a time on each line. Zamiana mowy na tekst, free and with no login.',
  browserLead:
    'Turn Polish speech from a video, a voice message or a recording into text with every special letter in place and a time on each line. Zamiana mowy na tekst, free, with no login, and the file never leaves your device.',
  dropKind: 'video',
  dropNoun: 'Polish video or audio',

  whyTitle: 'Polish speech to text, with the spelling Polish needs',
  why: [
    'Polish is spoken by tens of millions of people, most of them in Poland, and by large Polish communities in the UK, Germany and the United States. The usual jobs are a transkrypcja (transcript) of a wykład (lecture), a spotkanie (meeting), a wywiad (interview), a podcast, a YouTube video or a wiadomość głosowa (voice message) from WhatsApp. This page gives you Polish text with a timestamp on every line and opens the uploader with Polish already chosen.',
    'Polish is written mostly as it sounds, apart from a handful of sounds that have two spellings, but it is full of endings: seven cases mean that nearly every noun, adjective and name changes form. Those two things are where a transcript needs a check, and the sections below list them.',
  ],

  sections: [
    {
      title: 'Spelling traps in Polish text',
      bullets: [
        {
          title: 'Nine letters with marks.',
          text: 'Polish adds ą, ć, ę, ł, ń, ó, ś, ź and ż to the Latin alphabet, and each is a letter in its own right, not an accent you can drop: sad (orchard) and sąd (court) are different words.',
        },
        {
          title: 'Sounds with two spellings.',
          text: 'Ó and u sound the same, ż and rz sound the same, and h and ch sound the same. The recogniser has to know which spelling a word takes, as with może (maybe) and morze (sea), which are said identically.',
        },
        {
          title: 'Endings on names and places.',
          text: 'A name changes with its job in the sentence: Warszawa becomes w Warszawie, Gdańsk becomes z Gdańska and pan Kowalski becomes z panem Kowalskim. Check each ending on a name against the audio, and put the plain form of the name in the vocabulary hint under More options.',
        },
        {
          title: 'Past tense follows the speaker.',
          text: 'A man says byłem and a woman byłam for I was, and every past-tense verb in the first person singular follows the same pattern. The transcript writes what it hears, so if an ending does not match the speaker, replay the line before you change it.',
        },
        {
          title: 'Numbers, dates and amounts.',
          text: 'Polish writes a decimal with a comma, 3,5, and puts the month of a date in the genitive form, 23 listopada 2026. A year is spoken as an ordinal, dwa tysiące dwudziesty szósty for 2026. The transcript may show numbers as digits or as words, so check every figure against the audio.',
        },
      ],
    },
    {
      title: 'Standard Polish, regional speech and mixed languages',
      paragraphs: [
        'Standard Polish is what news, lectures, YouTube channels and most podcasts use, and the written form is the same wherever the speaker comes from. Regional speech, such as the highland speech of the south, Silesian or Kashubian, was not part of our test, and when a speaker moves into one of these the transcript may have gaps or wrong words. Keep the language on Polish and read those passages with care.',
        'Work and technology talk in Polish often includes English words, and the recogniser may write such a word in English or in a Polish spelling. Names that come from other languages are a likely trouble spot as well. Put names, product names and course terms into the vocabulary hint, spelled the way you want them to appear.',
        'A foreign film shown with a lektor, one voice reading a Polish translation over the original sound, has two languages at once. Keep the language on Polish if the lektor is what you want, and expect to correct the places where the original voice breaks through.',
      ],
    },
    {
      title: 'What our test says about Polish',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Polish clips, people reading sentences aloud. Standard got about 15 words in 100 wrong. High accuracy got about 6, which is fewer than half as many mistakes, and one of the better results among the languages we counted in words. For a text you will read closely, quote or publish, choose High accuracy; Standard is enough to find the topic or a moment in a long recording.',
        'Twenty clips is a small sample, the speakers read sentences aloud in a quiet setting, and the test ran on an ordinary computer in late October 2026. The browser version of each model uses compact number formats, which can cost a little accuracy. We did not test Polish voice messages, phone calls or noisy rooms, so for those expect more mistakes than the numbers suggest.',
      ],
    },
    {
      title: 'What the Polish output looks like, on one real clip',
      paragraphs: [
        'This is one of the test clips, a sentence of about six seconds read aloud, with nothing corrected. It means: therefore one can assume that the annotation was added as a descriptive label. The three lines below are what was said, what Standard wrote and what High accuracy wrote.',
        'Standard heard the opening words as W sobie obsłustym, which is nonsense here, and turned etykiety opisowej into etykiet teopisowej, where teopisowej is not a Polish word. High accuracy matched every word except one: it wrote adnotacje (annotations, plural) where the sentence needs adnotację (one annotation). That wrong-ending slip is the kind to look for when you proofread Polish.',
      ],
      bullets: [
        {
          title: 'What was said.',
          text: 'W związku z tym można założyć, że adnotację dodano w charakterze etykiety opisowej.',
        },
        {
          title: 'What Standard wrote.',
          text: 'W sobie obsłustym można założyć, że adnotacji dodano w charakterze etykiet teopisowej.',
        },
        {
          title: 'What High accuracy wrote.',
          text: 'W związku z tym można założyć, że adnotacje dodano w charakterze etykiety opisowej.',
        },
      ],
    },
  ],

  howTitle: 'How to convert Polish audio to text',
  howToDescription:
    'Add a Polish recording, choose the quality, press Transcribe, check the special letters, endings and numbers and download the transcript.',
  steps: [
    {
      title: 'Add your Polish recording',
      text: 'Put the file in the drop box above, or press Choose a file. Phone videos, WhatsApp voice messages and MP3 or M4A recordings all work. The uploader opens with Polish chosen under Language.',
    },
    {
      title: 'Choose the quality, then press Transcribe',
      text: 'Standard is enough to find the topic of a clear recording. For anything you will quote or publish, choose High accuracy: on Polish it made fewer than half as many mistakes in our test. Then press Transcribe.',
      browser: {
        text: 'Standard is enough to find the topic of a clear recording. For anything you will quote or publish, choose High accuracy: on Polish it made fewer than half as many mistakes in our test. High accuracy is offered if your device can run it (a choice it cannot run is greyed out, with the reason), and it is a larger first-time download. Then press Transcribe.',
      },
    },
    {
      title: 'Follow the progress',
      text: 'Lines appear with their times as the file is processed. Enhance audio is on by default and brings up quiet voices.',
      browser: {
        text: 'Lines appear with their times as the file is processed. Enhance audio is on by default and brings up quiet voices. The first time, your browser also downloads the speech model once and keeps it for later.',
      },
    },
    {
      title: 'Check the letters, endings and numbers, then download',
      text: 'Read the lines marked as unsure, look at ą, ę and ó, at the endings on names and at numbers and dates, then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Polish transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. The Polish letters are kept in every download, and the text files are saved as UTF-8. If a player shows ą or ł as strange symbols, tell it to read the file as UTF-8.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Polish text to read, quote and paste' },
    { name: 'SRT', use: 'Polish subtitles (napisy) for players and editors' },
    { name: 'VTT', use: 'Polish subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Polish transcripts',
  tips: [
    {
      title: 'Set the language to Polish yourself.',
      text: 'Auto-detect decides from the start of the file. A recording that opens with music, an English greeting or a lektor’s introduction may be taken for another language, and choosing Polish rules that out.',
    },
    {
      title: 'Take High accuracy when the text will be used.',
      text: 'In our test it got about 6 words in 100 wrong against about 15 on Standard. Spend the extra waiting time on lectures, interviews and anything that someone will quote.',
    },
    {
      title: 'Give the hint names and terms in their plain form.',
      text: 'Put the surnames, towns, firms and technical terms you expect into the hint under More options, spelled as you want them in print. That helps the recogniser spell them, though you still need to check the endings.',
    },
    {
      title: 'Open the Polish subtitles in your own player.',
      text: 'Export the SRT, load it in the player or editor you will use and look at the ą, ę and ł. If they turn into strange symbols, set the text encoding to UTF-8: some older players assume a legacy Central European encoding such as Windows-1250.',
    },
  ],

  faqs: [
    {
      question: 'Can I convert Polish audio to text for free?',
      answer:
        '{limits} There is nothing to sign up for and no daily or monthly quota, so the tenth Polish recording costs the same as the first: nothing.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long Polish file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Polish speech to text?',
      answer:
        'On 20 clean clips, Standard got about 15 words in 100 wrong and High accuracy about 6. Treat that as a best case: noise, regional speech, foreign names and people talking over each other make it worse. Endings, names and numbers need the most checking.',
    },
    {
      question: 'Does it write ą, ę, ł and ż correctly?',
      answer:
        'Yes, the transcript uses the Polish letters with their marks. The risk is not a missing mark but a wrong pick between sounds that share a spelling, such as ż and rz, ó and u, or h and ch, and a wrong case ending. Check those against the audio.',
    },
    {
      question: 'Can I get English text from Polish audio?',
      answer:
        'Yes. In More options, set Output to Translate to English. The translation is automatic and we did not measure how good it is for Polish, so read it before you use it, especially for names and numbers.',
    },
    {
      question: 'Can I make Polish subtitles for my own video?',
      answer:
        'Yes. Transcribe the video, correct the text, download SRT or VTT and add that file as the subtitles in YouTube Studio or in your editor. Check that each Polish line fits the screen before you export. The guide to adding subtitles shows each step.',
    },
  ],

  links: [
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Read a Polish talk or video in English when you do not speak Polish.',
    },
    {
      label: 'Interview transcription',
      path: '/interview-transcription',
      note: 'Turn a Polish wywiad or research interview into text with a time on each line.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put the Polish SRT or VTT file on a video in YouTube, VLC or an editor.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'How the accuracy tests were run, to put the Polish numbers on this page in context.',
    },
  ],
};
