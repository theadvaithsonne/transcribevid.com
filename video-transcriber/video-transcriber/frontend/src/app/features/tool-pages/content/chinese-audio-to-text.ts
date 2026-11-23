import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Chinese audio to text',
  h1: 'Chinese audio to text, in Mandarin characters with timestamps',
  lead: 'Turn Mandarin speech from a video, a lecture or a meeting recording into Chinese text with a time on every line. 音频转文字, free and with no login.',
  browserLead:
    'Turn Mandarin speech from a video, a lecture or a meeting recording into Chinese text with a time on every line. 音频转文字, free, with no login, and the file never leaves your device.',
  dropKind: 'video',
  dropNoun: 'Chinese video or audio',

  whyTitle: 'Chinese speech to text, written in characters',
  why: [
    'Mandarin is the first language of hundreds of millions of people in mainland China and Taiwan. People search for 语音转文字 (speech to text) or 视频转文字 (video to text) when they need a 会议 (meeting), a 采访 (interview), a 网课 (online class) or a short video written down. This page gives you Chinese text with a timestamp on every line, ready to read, search or turn into SRT and VTT subtitles (字幕), and it opens the uploader with Chinese already chosen under Language.',
    'Chinese works as a draft, not as a finished text. On clear read-aloud speech High accuracy got about 12 characters in 100 wrong and Standard about 15. Each character stands for one syllable and many characters sound alike, so a wrong character often reads naturally and is easy to miss. Check the transcript against the audio.',
  ],

  sections: [
    {
      title: 'Script, sound-alikes and numbers to check',
      bullets: [
        {
          title: 'Simplified or Traditional.',
          text: 'Mainland China and Singapore write Simplified characters; Taiwan, Hong Kong and Macau write Traditional ones. The Language list has one Chinese entry, so you cannot pick a script: the recogniser chooses, and the site cannot convert one into the other. In our test Standard sometimes wrote Traditional for speech read from Simplified text, and High accuracy did not. A word processor can convert afterwards, but not always cleanly: 发 is 發 in 发展 and 髮 in 头发.',
        },
        {
          title: 'Characters that sound alike.',
          text: 'Many Mandarin words sound the same or differ only in tone, so the recogniser picks the character from context. Pairs that are easy to confuse are 的, 地 and 得 (all pronounced de as grammar words), 在 and 再 (both zài) and 他, 她 and 它 (all tā). A wrong character that sounds right reads smoothly, so follow the audio rather than skimming.',
        },
        {
          title: 'Numbers and dates.',
          text: 'The transcript can write a number as digits (13) or as Chinese numerals (十三), and which you get changes from clip to clip, so pick one style when you edit. Large numbers count in 万 (10,000) and 亿 (100 million), so 3万 is 30,000. Dates run year, month, day (2026年11月23日).',
        },
        {
          title: 'Names, places and foreign words.',
          text: 'Many characters share a sound, so a person’s name can be written several ways, and foreign names are turned into characters in more than one way. In our test clips, place names and rare terms were often written with the wrong characters. Put names and terms, spelled as you want them, into the vocabulary hint under More options.',
        },
        {
          title: 'Punctuation.',
          text: 'Chinese has its own full-width marks (，。、？！). In our test not one output used the Chinese comma: commas were plain (,), and High accuracy often left a space between phrases or no mark at all. Add the marks you need in the editor. Subtitles are cut at pauses and at marks, so with little punctuation some subtitles run long.',
        },
      ],
    },
    {
      title: 'Mandarin, other Chinese languages and accents',
      paragraphs: [
        'The Chinese entry in the Language list means Mandarin: Putonghua (普通话) on the mainland, Guoyu (国语) in Taiwan. Cantonese (粤语), Shanghainese and Hokkien are spoken languages of their own, and the list has no Cantonese choice. This page is not made for them and we have no results for them here, so treat any text from such a recording as a rough guess.',
        'Clear standard Mandarin from one speaker is the easiest case. A strong regional accent can make it harder, and so can a recording that switches between Mandarin, a local variety and English. The mainland and Taiwan also use different words for some things, such as 软件 (mainland) and 軟體 (Taiwan) for software, so a transcript follows the speaker’s own vocabulary.',
        'The transcript is plain characters: pinyin and tone marks are not added, so it is not a learning aid.',
      ],
    },
    {
      title: 'One real Chinese test clip, line by line',
      paragraphs: [
        'A person read aloud a sentence meaning that, between 10 and 11 at night Mountain Daylight Time, the prisoners in the yard started a fire. Look at the script, at the punctuation, and at the time zone term 山区夏令时, which both models turned into something that looks like a place name.',
      ],
      bullets: [
        {
          title: 'Words read aloud.',
          text: '山区夏令时晚上 10 点到 11 点之间，院子里的犯人们引发了一场火灾。',
        },
        {
          title: 'Standard wrote.',
          text: '山區縣嶺市晚上10點到11點之間,院子裡的犯人們引發了一場火災。',
        },
        {
          title: 'High accuracy wrote.',
          text: '山区县林市晚上10点到11点之间 院子里的犯人们引发了一场火灾',
        },
      ],
    },
    {
      title: 'How accurate is Chinese transcription here?',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Chinese clips, people reading sentences aloud. Chinese has no spaces between words, so we counted wrong characters instead of words: Standard got about 15 characters in 100 wrong and High accuracy about 12. Our scoring treated Simplified and Traditional as the same and ignored punctuation, so a wrong script or a missing comma is not in these numbers.',
        'The gap is about three characters in 100, so High accuracy helps but does not change the kind of result. At 12 in 100, a sentence of 20 characters has on average a couple of wrong ones. The clips are quiet read speech, so meetings, calls and noisy rooms will do worse, and the browser version of each model uses compact number formats that can cost a little more. We did not measure Best accuracy or Chinese voice messages.',
      ],
    },
  ],

  howTitle: 'How to convert Chinese audio to text',
  howToDescription:
    'Add a Chinese recording, choose the quality, press Transcribe, check the script, names and numbers and download the transcript.',
  steps: [
    {
      title: 'Add your Chinese recording',
      text: 'Put the file in the drop box above, or press Choose a file. Phone videos, recordings and MP3 or M4A files all work. The uploader opens with Chinese chosen under Language.',
    },
    {
      title: 'Choose the quality, then press Transcribe',
      text: 'Standard is fine for a rough draft of a clear voice. For anything you will quote or publish, choose High accuracy: it is slower and, in our test, made fewer mistakes. Best accuracy was not tested in Chinese. Then press Transcribe.',
      browser: {
        text: 'Standard is fine for a rough draft of a clear voice. For anything you will quote or publish, choose High accuracy: it is slower and, in our test, made fewer mistakes. Best accuracy was not tested in Chinese. Your device may not offer them (a choice it cannot run is greyed out, with the reason), and each is a larger first-time download. Then press Transcribe.',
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
      title: 'Check the script, names and numbers, then download',
      text: 'Read the lines marked as unsure, look at the script of the first lines, at names, numbers and words that sound alike, then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Chinese transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. Chinese characters are kept in every download, saved as UTF-8.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Chinese text to read, quote and paste' },
    { name: 'SRT', use: 'Chinese subtitles (字幕) for players and editors' },
    { name: 'VTT', use: 'Chinese subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Chinese transcripts',
  tips: [
    {
      title: 'Choose Chinese yourself, and keep to Mandarin.',
      text: 'Auto-detect decides from the start of the file, so an opening in English or with music can send it the wrong way. Choosing Chinese avoids that, but it will not help a Cantonese recording.',
    },
    {
      title: 'Pick High accuracy when the script matters.',
      text: 'In our clips Standard sometimes wrote Traditional characters and High accuracy did not, and High accuracy got about three fewer characters in 100 wrong. Use it for lectures, interviews and anything you publish.',
    },
    {
      title: 'Spell the names for the recogniser.',
      text: 'People, places, brands and technical terms are where a sound-alike character slips in. Type them into the vocabulary hint under More options, in the characters you want.',
    },
    {
      title: 'Check the subtitle width before you publish.',
      text: 'Chinese has almost no spaces, and a long subtitle can be broken only at a space, so a Chinese subtitle can come out as one wide line. Download the SRT, watch it in your player and shorten any line that is too wide in a subtitle editor.',
      browser: {
        text: 'Chinese has almost no spaces, and a long subtitle can be broken only at a space, so a Chinese subtitle can come out as one wide line. Download the SRT, watch it in your player and shorten any line that is too wide in a subtitle editor. For a Chinese PDF, your browser opens its print window: choose Save as PDF there.',
      },
    },
  ],

  faqs: [
    {
      question: 'Can I convert Chinese audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can transcribe as many Chinese recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Chinese speech to text?',
      answer:
        'Usable as a draft, not as finished text. On 20 clean clips, counted by characters, Standard got about 15 in 100 wrong and High accuracy about 12. Names, numbers and words that sound alike need the most checking, and noise or a strong accent makes it worse.',
    },
    {
      question: 'Will the Chinese text be Simplified or Traditional?',
      answer:
        'Either can appear. The recogniser chooses the script and the site cannot convert between them. In our clips, read from Simplified text, High accuracy wrote Simplified and Standard sometimes wrote Traditional; we did not test recordings from Taiwan or Hong Kong. If you get the wrong script, try High accuracy or convert the text in a word processor.',
    },
    {
      question: 'Can I transcribe Cantonese or another Chinese language here?',
      answer:
        'Not reliably. The Language list has one Chinese entry for Mandarin and no Cantonese choice, and we have no results here for Cantonese, Shanghainese or Hokkien. A Mandarin recording with an accent is fine to try on High accuracy.',
    },
    {
      question: 'Can I make Chinese or English subtitles for a Chinese video?',
      answer:
        'Yes. Transcribe the video, correct the text, download SRT or VTT and add that file as the subtitles in YouTube Studio or your editor. For English subtitles, set Output to Translate to English in More options first, and read the result before you publish.',
    },
  ],

  links: [
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Get an English draft of a Chinese interview, lecture or video.',
    },
    {
      label: 'Meeting recording to text',
      path: '/meeting-recording-to-text',
      note: 'Turn a Chinese meeting recording into text with a time on each line.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put the Chinese SRT or VTT file on a video in YouTube, VLC or an editor.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'How Standard and High accuracy compare in 16 other languages, including Japanese and Thai, which are counted by characters like Chinese.',
    },
  ],
};
