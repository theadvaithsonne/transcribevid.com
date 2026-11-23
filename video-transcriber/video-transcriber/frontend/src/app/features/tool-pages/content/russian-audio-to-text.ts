import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Russian audio to text',
  h1: 'Russian audio to text, in Cyrillic with a time on every line',
  lead: 'Turn Russian speech from a video, a voice message or a recording into Cyrillic text with a time on each line. Перевести аудио в текст, free and with no login.',
  browserLead:
    'Turn Russian speech from a video, a voice message or a recording into Cyrillic text with a time on each line. Перевести аудио в текст, free, with no login, and the file never leaves your device.',
  dropKind: 'video',
  dropNoun: 'Russian video or audio',

  whyTitle: 'Russian speech to text: one of the stronger results we measured',
  why: [
    'Russian is spoken across Russia, Belarus, Kazakhstan and Kyrgyzstan, widely in Ukraine and Moldova, and in large communities in the Baltic states, Germany, Israel and the USA. People search for расшифровка аудио, видео в текст or Russian speech to text when they need a лекция (lecture), совещание (meeting), интервью (interview), podcast, YouTube video or голосовое сообщение (voice message) from a chat app as text. This page gives you Russian text with a timestamp on every line, and it opens the uploader with Russian already chosen under Language.',
    'Russian was among the best results we measured, as the numbers below show. It is still not simple: unstressed vowels are not spoken as they are written, and words change their endings with their job in the sentence. The sections below say what to check.',
  ],

  sections: [
    {
      title: 'The spelling to check in Russian text',
      bullets: [
        {
          title: 'ё and stress.',
          text: 'Everyday Russian often writes ё as plain е, so the transcript may show either. Most words do not change, but все (everyone) and всё (everything) are different words, so search for them if your text needs the right one. Ordinary Russian writing does not mark stress, and you should not expect stress marks in the transcript; if you are learning the language, add them yourself.',
        },
        {
          title: 'Words that sound the same.',
          text: 'Some pairs are spoken alike and written differently: тоже (also) and то же (the same), чтобы (so that) and что бы, or the verb endings -тся and -ться, which are pronounced the same. The recogniser has to choose from the meaning, so check them wherever the meaning could go either way.',
        },
        {
          title: 'Names and endings.',
          text: 'A Russian word changes its ending inside a sentence: Москва, then в Москве, then из Москвы. A speaker who says Ивану Петровичу is talking about a man called Иван Петрович. Many surnames also have a female form, Иванов and Иванова, and one wrong letter names the wrong person. Check every name against the audio.',
        },
        {
          title: 'Rare words and foreign names.',
          text: 'Speech tells the recogniser how a word sounds, not how it is spelled. An unstressed о is spoken like а, so молоко sounds like малако, and a surname, a village or a technical term it has never met can come out spelled by its sound. English words in Russian speech, such as brand names or computer terms, may be written in Cyrillic or in Latin letters.',
        },
        {
          title: 'Numbers and dates.',
          text: 'Russian writes a comma as the decimal point (3,5), a space between thousands (12 000), and a date as 23.11.2026 or as 23 ноября 2026 года. A number may come out as digits or as words: in one test clip, both models wrote 100% for the spoken стопроцентной (“a hundred per cent”). Check every number against the audio.',
        },
      ],
    },
    {
      title: 'Russian recordings, accents and mixed languages',
      paragraphs: [
        'Our test clips are one person at a time reading sentences in standard Russian, the style of news and audiobooks. Regional accents, second-language speakers, fast talk, slang, several people at once and a poor phone line were not tested, and each can make a transcript worse.',
        'Many speakers mix in other languages: English words in work, games and computing, and Ukrainian or another local language in some places. Keep the Language on Russian and expect the mixed-in words to be the weakest lines. If most of a recording is Ukrainian, choose Ukrainian instead, because a recogniser told to expect Russian can write Ukrainian speech badly. A recording that keeps switching is best cut into parts in an audio editor first, so each part gets its own language.',
        'In lectures and meetings, formal speech calls people by a first name and a patronymic, such as Анна Сергеевна, so check that both are written in full and correctly.',
      ],
    },
    {
      title: 'How accurate is Russian transcription here?',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Russian clips, people reading sentences aloud. Standard got about 10 words in 100 wrong and High accuracy about 4, so High accuracy made fewer than half as many mistakes. In a text of 1,000 words that is roughly 40 words to fix with High accuracy and about 100 with Standard. Twenty clips is a small test, so take the numbers as a guide, not a promise.',
        'The clips were recorded on 28 October 2026 on an ordinary computer, and the browser version of each model uses compact number formats, so real results may be slightly worse. We did not measure Russian voice messages, phone calls or noisy rooms, so we have no number for them; expect more mistakes there. For anything you will publish, quote or turn into subtitles, choose High accuracy. Standard is a fair first look at a clear recording.',
      ],
    },
    {
      title: 'What a Russian transcript looks like',
      paragraphs: [
        'This is one of the 20 test clips, a sentence of about 8 seconds that a speaker read aloud, with what each model wrote.',
      ],
      bullets: [
        {
          title: 'Read aloud.',
          text: 'Горячий шоколад отвечает стандартам Бельгии. Хотя фруктовые соки стоят дорого, они имеют превосходное качество.',
        },
        {
          title: 'Standard wrote.',
          text: 'Горячий шоколад отвечает стандартам Бельгии, хотя фруктовый соки стоят дорого, они имеют превосходное качество. Two slips: фруктовый instead of фруктовые, which does not agree with the plural соки, and a comma that joins what the speaker said as two sentences.',
        },
        {
          title: 'High accuracy wrote.',
          text: 'Горячий шоколад отвечает стандартам Бельгии. Хотя фруктовые соки стоят дорого, они имеют превосходное качество. This matches the sentence that was read, word for word.',
        },
      ],
    },
  ],

  howTitle: 'How to convert Russian audio to text',
  howToDescription:
    'Add a Russian recording, choose the quality, press Transcribe, check the endings, names and numbers and download the transcript.',
  steps: [
    {
      title: 'Add your Russian recording',
      text: 'Put the file in the drop box above, or press Choose a file. Phone videos, voice messages saved from a chat app and MP3 or M4A recordings all work. The uploader opens with Russian chosen under Language.',
    },
    {
      title: 'Choose the quality, then press Transcribe',
      text: 'Standard is a fair first look at a clear voice. For anything you will publish, quote or use for subtitles, choose High accuracy or Best accuracy: slower, with fewer mistakes. Then press Transcribe.',
      browser: {
        text: 'Standard is a fair first look at a clear voice. For anything you will publish, quote or use for subtitles, choose High accuracy or Best accuracy if your device offers them (a choice it cannot run is greyed out, with the reason): slower, with fewer mistakes, and each is a larger first-time download. Then press Transcribe.',
      },
    },
    {
      title: 'Follow the progress',
      text: 'Lines appear with their times while the file is processed. Enhance audio and Skip silence & music are on by default; the first evens out quiet speakers and the second skips silent and musical parts.',
      browser: {
        text: 'Lines appear with their times while the file is processed. Enhance audio and Skip silence & music are on by default; the first evens out quiet speakers and the second skips silent and musical parts. The first time, your browser also downloads the speech model once and keeps it for later.',
      },
    },
    {
      title: 'Check endings, names and numbers, then download',
      text: 'Read the lines marked as unsure, then look at endings on names, at numbers and at е and ё. Fix any line in the editor, then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Russian transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. The Russian letters are kept in every download. Russian words are often longer than English ones, so if you make subtitles, check that each line fits on the screen before you export.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Russian text to read, quote and paste' },
    { name: 'SRT', use: 'Russian subtitles (субтитры) for players and editors' },
    { name: 'VTT', use: 'Russian subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Russian transcripts',
  tips: [
    {
      title: 'Tell it the language first.',
      text: 'Auto-detect listens to the start of the file. A video that opens with music, an English intro or a few Ukrainian words can be labelled with the wrong language, and then the whole transcript is wrong. Choosing Russian yourself avoids that.',
    },
    {
      title: 'Use High accuracy for anything you will publish.',
      text: 'On our test clips High accuracy made fewer than half as many mistakes as Standard. For subtitles, an article or a quotation it leaves much less to correct afterwards.',
    },
    {
      title: 'Type names the way you want them printed.',
      text: 'In the vocabulary hint under More options, write each person, firm, place or product as it should appear in your text, in Cyrillic or in Latin letters, and with the patronymic where you use one. The recogniser will follow your spelling more often.',
    },
    {
      title: 'If the letters look wrong, check the encoding.',
      text: 'TXT, SRT, VTT and Markdown are saved as UTF-8. An old program that expects Windows-1251 shows Russian text as a run of letters such as Р and С. Open the file as UTF-8 in that program, or in a modern editor.',
      browser: {
        text: 'TXT, SRT, VTT and Markdown are saved as UTF-8. An old program that expects Windows-1251 shows Russian text as a run of letters such as Р and С. Open the file as UTF-8 in that program, or in a modern editor. For a Russian PDF, your browser opens its print window: choose Save as PDF there.',
      },
    },
  ],

  faqs: [
    {
      question: 'Can I convert Russian audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can transcribe as many Russian recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Russian speech to text?',
      answer:
        'Better than for most languages. On 20 clean clips, Standard got about 10 words in 100 wrong and High accuracy about 4. Noise, fast talk, slang and several voices at once make it worse, and names, numbers and endings need the most checking.',
    },
    {
      question: 'Will the transcript write ё or е?',
      answer:
        'It may write either, because everyday Russian often uses е for ё. In most words nothing changes, but все (everyone) and всё (everything) are different words. Replace by hand if your style needs ё everywhere.',
    },
    {
      question: 'What if my recording mixes Russian with Ukrainian or English?',
      answer:
        'Set the Language to the main language of the recording and expect the mixed-in passages to be the weakest lines. If most of the recording is Ukrainian, choose Ukrainian instead, and cut a recording that keeps switching into parts first.',
    },
    {
      question: 'Can I get English text from Russian audio?',
      answer:
        'Yes. In More options, set Output to Translate to English. We have not measured how good the translation is for Russian, so read it before you use it. Russian names can be spelled in more than one way in English, and numbers need checking.',
    },
  ],

  links: [
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Get an English draft of a Russian interview, lecture or news report.',
    },
    {
      label: 'Lecture to text',
      path: '/lecture-to-text',
      note: 'Turn a long Russian лекция into searchable text with a time on each line.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put the Russian SRT or VTT file on a video in YouTube, VLC or an editor.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'Russian measured on 20 test clips: about 10 wrong words in 100 on Standard and about 4 on High accuracy.',
    },
  ],
};
