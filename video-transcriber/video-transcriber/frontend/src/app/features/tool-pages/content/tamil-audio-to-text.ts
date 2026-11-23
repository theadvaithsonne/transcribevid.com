import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Tamil audio to text',
  h1: 'Tamil audio to text: what to expect, and what helps',
  lead: 'Turn Tamil speech from a video, a voice note or a recording into Tamil text with a time on every line (ஆடியோவை உரையாக மாற்றுதல்), free and with no login. Tamil is among the weakest languages we measured: even on High accuracy about 74 words in 100 came out wrong, so most of the text is wrong, and this page tells you what to expect.',
  browserLead:
    'Turn Tamil speech from a video, a voice note or a recording into Tamil text with a time on every line (ஆடியோவை உரையாக மாற்றுதல்), free, with no login, and the file never leaves your device. Tamil is among the weakest languages we measured: even on High accuracy about 74 words in 100 came out wrong, so most of the text is wrong, and this page tells you what to expect.',
  dropKind: 'video',
  dropNoun: 'Tamil video or audio',

  whyTitle: 'Tamil speech to text: a rough draft, not a finished text',
  why: [
    'In our test on 20 clean Tamil clips, people reading sentences aloud, High accuracy got about 74 words in 100 wrong and Standard about 78. That is roughly three words in four, so most of what you get is wrong: a rough draft at best. It may help you find the topic of a recording, pick out some keywords and jump to a place by its timestamp. It is not a text to publish or quote, and for anything you must rely on, a human Tamil transcriber is still the safe route.',
    'Tamil is the language of Tamil Nadu and Puducherry in India, an official language of Sri Lanka and Singapore, and of large communities in Malaysia and elsewhere. You might try Tamil speech to text on a நேர்காணல் (interview), a விரிவுரை (lecture), a family voice note or a video, to find out what is in it. This page opens the uploader with Tamil already chosen under Language, and the text comes in Tamil script with a timestamp on each line.',
  ],

  sections: [
    {
      title: 'How accurate is Tamil transcription here?',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Tamil clips in October 2026, on an ordinary computer. High accuracy got about 74 words in 100 wrong and Standard about 78, so High accuracy is a little ahead and neither is good. Twenty clips is a small test, and the browser version of each model uses compact number formats, so real results may be slightly worse.',
        'The count is strict: a word is wrong if one letter or one vowel sign is off. Several wrong words in our example below are only one letter or one sign off. Also, our clips were cleaned recordings of people reading written sentences, and we did not measure everyday talk, phone audio or several speakers, which are usually harder.',
        'Choose High accuracy. Standard is not worth using for Tamil: it got about 78 wrong words in 100, against about 74 for High accuracy. The gap is small. We did not test Best accuracy for Tamil.',
      ],
    },
    {
      title: 'Tamil spelling traps to check in every line',
      bullets: [
        {
          title: 'Letters for close sounds.',
          text: 'Tamil has three l-letters (ல, ள, ழ), three n-letters (ந, ன, ண) and two r-letters (ர, ற). The sounds are close, so a wrong letter gives another word or none. In our example below Standard wrote உளரந்த where the reference has உலர்ந்த: the l-letter changed and the dot on ர் was lost.',
        },
        {
          title: 'Vowel signs and the dot.',
          text: 'Vowel signs sit before, after, above, below or around a consonant, and the dot called the pulli removes its vowel, so one wrong mark changes the word. In the example, the reference has பொடிகளையும் and Standard wrote புடிகளையும்.',
        },
        {
          title: 'Long words and joined endings.',
          text: 'The meaning of “to” or “with” is joined to the noun: வீட்டுக்கு is “to the house”. Formal spelling adds a consonant between some words, as in அதனைச் சுத்தமான, and many writers leave it out. In our example Standard added one that the reference lacks, so it counts as wrong.',
        },
        {
          title: 'Names, English words and numbers.',
          text: 'Tamil has no separate letters for g, d and b, which share a letter with k, t and p, so a foreign name can be spelled in more than one way. Numbers may come out as digits or as words, and in India large amounts are counted in லட்சம் (100,000) and கோடி (10,000,000). Check every name and amount.',
        },
      ],
    },
    {
      title: 'Spoken Tamil, written Tamil and places',
      paragraphs: [
        'Written and spoken Tamil differ a lot. News bulletins and formal speeches stay close to the written language, while conversation does not: the written போகிறேன் (“I am going”) is said போறேன் in daily talk. Our test clips were written sentences read aloud, so for films, chat and ordinary conversation we have no number and you should expect more mistakes. We cannot say whether a transcript writes what was said or a tidied form.',
        'Speech also differs by place: Tamil Nadu regions, Sri Lanka, Malaysia and Singapore each have their own sound and everyday words. Daily Tamil mixes in English words such as மீட்டிங் (“meeting”), which a transcript may write in Tamil letters, in English letters or wrongly. Keep Language on Tamil and check those passages first.',
      ],
    },
    {
      title: 'What Tamil output looks like in our test',
      paragraphs: [
        'This is one of the 20 test clips, a sentence of about eight seconds read aloud (roughly: mix the two dry powders together, then squeeze with clean wet hands and shape into a ball). It went better than the average, so do not expect every clip to look like this. Without punctuation, Standard differs from the reference in 7 of 13 words and High accuracy in 4. In the Standard line, இறக்கைகளால் is a real word meaning “with wings”, where the speaker said ஈர கைகளால், “with wet hands”: a wrong guess can read like fluent Tamil, so a quick skim is not enough.',
      ],
      bullets: [
        { title: 'What was said.', text: 'உலர்ந்த இரண்டு பொடிகளையும் ஒன்றாக கலந்து பின்பு அதனை சுத்தமான ஈர கைகளால் கசக்கி உருண்டை பிடிக்கவும்.' },
        { title: 'What Standard wrote.', text: 'உளரந்த இரண்டு புடிகளையும் மொன்றாகக் கலந்து பின்பு அதனைச் சுத்தமான இறக்கைகளால் கசைக்கை உருண்டை பிடிக்கவும்.' },
        { title: 'What High accuracy wrote.', text: 'உலருந்து இரண்டு பொடிகளையும் ஒன்றாக கலந்து பின்பு அதனை சுத்தமான ஈரைக் கைகளால் கசைக்கி ஒருண்டை பிடிக்கவும்.' },
      ],
    },
  ],

  howTitle: 'How to convert Tamil audio to text',
  howToDescription:
    'Add a short, clear Tamil recording, choose High accuracy, press Transcribe, replay and correct each line and download the text.',
  steps: [
    {
      title: 'Add a short, clear Tamil recording',
      text: 'Put the file in the drop box above, or press Choose a file. Start with a short clip with one voice, to see what you get before a long one. The uploader opens with Tamil chosen under Language.',
    },
    {
      title: 'Choose High accuracy, then press Transcribe',
      text: 'For Tamil, Standard is not worth using: it got about 78 words in 100 wrong in our test. Pick High accuracy, which got about 74, then press Transcribe.',
      browser: {
        text: 'For Tamil, Standard is not worth using: it got about 78 words in 100 wrong in our test. Pick High accuracy, which got about 74, if your device offers it (a choice it cannot run is greyed out, with the reason); it is a larger first-time download. Then press Transcribe.',
      },
    },
    {
      title: 'Follow the progress',
      text: 'Lines appear with their times while the file is processed. Enhance audio and Skip silence & music are on by default; leave them on unless you have a reason to switch them off.',
      browser: {
        text: 'Lines appear with their times while the file is processed. Enhance audio and Skip silence & music are on by default; leave them on unless you have a reason to switch them off. The first time, your browser also downloads the speech model once and keeps it for later.',
      },
    },
    {
      title: 'Replay every line, correct it, then download',
      text: 'Start with the lines marked as unsure, but check the others too. Replay each line from its timestamp and fix it in the editor. Then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Tamil transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. Tamil letters, vowel signs and dots are kept in every download, and the text formats are saved as UTF-8.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Tamil text to correct while you listen' },
    { name: 'SRT', use: 'Tamil subtitles, to use only after you correct every line' },
    { name: 'VTT', use: 'subtitles for web video' },
    { name: 'PDF', use: 'a printable copy of the transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for the best Tamil result',
  tips: [
    {
      title: 'Short, clear clips beat long ones.',
      text: 'A short clip with one voice close to the microphone and no music gives the recogniser its best chance. To use one part of a long recording, cut it out and run it alone.',
    },
    {
      title: 'Set Language to Tamil by hand.',
      text: 'Auto-detect listens to the opening seconds only, so a recording that starts in English or with a song may be treated as another language and written in the wrong script.',
    },
    {
      title: 'Give the vocabulary hint your names and terms.',
      text: 'Under More options, type the names and technical words you expect, spelled the way you want them. It may help a name come out the same way each time. We have not measured how much it helps in Tamil, so check names anyway.',
    },
    {
      title: 'Saving Tamil text and subtitles.',
      text: 'TXT, SRT, VTT and Markdown are saved as UTF-8, so Tamil opens correctly in modern editors and video apps. If an older player shows boxes, switch its subtitle font to one that includes Tamil.',
      browser: {
        text: 'TXT, SRT, VTT and Markdown are saved as UTF-8, so Tamil opens correctly in modern editors and video apps. If an older player shows boxes, switch its subtitle font to one that includes Tamil. For a Tamil PDF, your browser opens its print window: choose Save as PDF there.',
      },
    },
  ],

  faqs: [
    {
      question: 'Can I convert Tamil audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can try as many Tamil recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer. Try a short clip first.',
      },
    },
    {
      question: 'How accurate is Tamil speech to text?',
      answer:
        'Not accurate enough to rely on. On 20 clean clips High accuracy got about 74 words in 100 wrong and Standard about 78. Treat the result as rough notes with timestamps and replay every line.',
    },
    {
      question: 'Can I publish or hand in the Tamil text as it is?',
      answer:
        'No. With about three words in four wrong in our test, it needs a full correction by someone who reads Tamil, which may take as long as typing it yourself. For subtitles, quotes or a legal, medical or business record, a human Tamil transcriber is still the safe route.',
    },
    {
      question: 'Does it work for everyday, Sri Lankan or English-mixed Tamil?',
      answer:
        'We have not measured them. Our clips were written sentences read aloud, so expect worse results for everyday speech, regional Tamil, the Tamil of Sri Lanka, Malaysia or Singapore and sentences with English words in them.',
    },
    {
      question: 'Can I get English text from Tamil audio?',
      answer:
        'There is an option, Output, Translate to English, under More options, but we did not measure it for Tamil. It comes from the same model that mishears much of the Tamil, so treat it as a guess at the subject, not a translation. High accuracy was not trained to translate and may give you the Tamil back, so for English try Standard or Best accuracy.',
    },
  ],

  links: [
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'How we ran the speech tests, with the measured table for 16 other languages, including Hindi and Bengali. Tamil is not in that table; the Tamil figures are on this page.',
    },
    {
      label: 'How to get a more accurate transcript',
      path: '/guides/accurate-transcripts',
      note: 'Clear audio, the right language and a vocabulary hint matter most for a hard language such as Tamil.',
    },
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'What the English option does, and what to check, before you try it on Tamil speech.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put a corrected Tamil SRT or VTT file on a video in YouTube, VLC or an editor.',
    },
  ],
};
