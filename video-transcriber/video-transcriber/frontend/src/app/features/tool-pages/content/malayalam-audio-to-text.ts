import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Malayalam audio to text',
  h1: 'Malayalam audio to text: a rough draft, with honest limits',
  lead: 'Turn Malayalam speech from a video, a voice message or a recording into Malayalam text with a time on every line. ഓഡിയോ ടെക്സ്റ്റാക്കി മാറ്റുക, free and with no login. A warning first: in our test the wrong, missing and extra words outnumbered the words spoken, so expect a rough draft at best.',
  browserLead:
    'Turn Malayalam speech from a video, a voice message or a recording into Malayalam text with a time on every line. ഓഡിയോ ടെക്സ്റ്റാക്കി മാറ്റുക, free, with no login, and the file never leaves your device. A warning first: in our test the wrong, missing and extra words outnumbered the words spoken, so expect a rough draft at best.',
  dropKind: 'video',
  dropNoun: 'Malayalam video or audio',

  whyTitle: 'What to expect from Malayalam speech to text',
  why: [
    'Please read this first: a Malayalam transcript from this page is a rough draft, not a text you can publish. In our test High accuracy got about 114 wrong words in 100, which is more mistakes than there are words, and Standard did worse, at about 126, so it is not worth using. A draft may still hint at the topic, give a few right words and show where each part begins. Short, clear clips with one voice help most, and for text you must rely on, a person who reads and writes Malayalam is the safe route.',
    'Malayalam is the main language of Kerala, spoken by tens of millions of people, including Malayali families in the Gulf countries. People search for Malayalam audio to text when they have a voice message, an അഭിമുഖം (interview), a പ്രസംഗം (speech), a വാർത്ത (news) clip or a YouTube video and want to read it. The uploader opens with Malayalam chosen under Language, and the text comes out in Malayalam script with a time on every line.',
  ],

  sections: [
    {
      title: 'What our test says about Malayalam',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Malayalam clips, people reading sentences aloud, with the language set by hand. The score counts wrong, missing and extra words per 100 words of the real text: about 126 for Standard and about 114 for High accuracy. That is the highest figure of all 58 languages we measured on High accuracy, and above 100 the mistakes outnumber the words.',
        'Malayalam words are long and one wrong letter makes a whole word wrong, so a word count is harsh here. Twenty clips are a small sample: people read the sentences aloud, and we ran both models on an ordinary computer in late October 2026. The browser version of each model uses compact number formats that can cost a little accuracy. Voice messages, calls, noise and regional speech were not tested, so do not expect better.',
      ],
    },
    {
      title: 'What Malayalam output looks like: one real clip',
      paragraphs: [
        'This is one of the test clips, a sentence of about nine seconds read aloud, with nothing corrected. It means: the Great Pyramid of Giza is the only one of the 7 wonders that still exists today. Below are what was said, what Standard wrote and what High accuracy wrote.',
        'Standard wrote an English sentence that picks up the Great Pyramid, the number 7 and “still exist” but says something different from what was said. In the two other clips we looked at, it wrote Devanagari letters (the script of Hindi) once and Roman letters once, so in none of the three did it write Malayalam script. High accuracy wrote Malayalam script that is partly close in sound, but only one word in nine, ഇന്നും (“even today”), is right: others swap a vowel sign (ഗിസയിലേ for ഗിസയിലെ) or lose the small closing sign that ends many words, and the digits 7 and 1 became words. That is one clip, not the average.',
      ],
      bullets: [
        {
          title: 'What was said.',
          text: 'ഗിസയിലെ ഗ്രേറ്റ് പിരമിഡ് മാത്രമാണ് ഇന്നും നിലനിൽക്കുന്ന 7 അത്ഭുതങ്ങളിൽ 1.',
        },
        {
          title: 'What Standard wrote.',
          text: 'In Gissai, there are 7 miracles that still exist in the Great Pyramid.',
        },
        {
          title: 'What High accuracy wrote.',
          text: 'ഗിസയിലേ ഗ്രേട പിരമിട്റ മാത്രവാണ ഇന്നും നിലനിലകുന്ന ഏള അദ്പുദംഗണില ഒന്ന',
        },
      ],
    },
    {
      title: 'Malayalam script, speech and names to check',
      bullets: [
        {
          title: 'Endings joined to the word.',
          text: 'Malayalam adds endings to a word where English uses small separate words. ഉം (“and” or “also”) is written onto the word before it, as in കുട്ടികളും (children too), so one wrong letter spoils a long word.',
        },
        {
          title: 'Chillu letters and the closing sign.',
          text: 'Letters such as ൻ, ർ, ൽ and ൾ (chillu letters) are consonants with no vowel, and many words end with a small sign that gives a very short closing “u”, as in ഇന്ന് (“today”). They are easy to drop, and the word changes when they go.',
        },
        {
          title: 'Speech, English words and Roman letters.',
          text: 'Everyday speech differs from the Malayalam of news and books, and from region to region, and speakers mix in English words such as മീറ്റിംഗ് (meeting). Many people chat in Roman letters (Manglish), but the transcript is meant to be in Malayalam script, and the Hinglish style is for Hindi only.',
        },
        {
          title: 'Numbers, dates and names.',
          text: 'Numbers may come out as digits or as words (ഒന്ന്, രണ്ട്, മൂന്ന്: one, two, three). Months may follow the Malayalam calendar, whose first month ചിങ്ങം (Chingam) starts in mid-August. Names such as തിരുവനന്തപുരം (Thiruvananthapuram, formerly Trivandrum) and കൊച്ചി (Kochi, formerly Cochin) also have older English spellings, so check every name, date and figure against the audio.',
        },
      ],
    },
    {
      title: 'When a rough Malayalam draft helps and when it does not',
      bullets: [
        {
          title: 'Finding your place.',
          text: 'A time on each line lets you jump to the part of a long recording that you need, and sound-alike spellings may let a Malayalam reader guess the topic.',
        },
        {
          title: 'Not always quicker.',
          text: 'With this many mistakes, correcting a long draft can take as long as typing from the audio. Try one short clip first.',
        },
        {
          title: 'Not for publishing.',
          text: 'Do not use it for subtitles, quotes, minutes or legal, medical or business records unless a Malayalam reader goes through every line.',
        },
        {
          title: 'A person for text you must trust.',
          text: 'A human transcriber who reads and writes Malayalam is the safe route, and the times on the draft can show where each part begins.',
        },
      ],
    },
  ],

  howTitle: 'How to convert Malayalam audio to text',
  howToDescription:
    'Add a short, clear Malayalam recording, choose High accuracy, press Transcribe, check each line against the audio and download the text.',
  steps: [
    {
      title: 'Add a short, clear Malayalam recording',
      text: 'Put the file in the drop box above, or press Choose a file. Start with a clip of a minute or less with one voice. Phone videos, WhatsApp voice messages and MP3 or M4A recordings all work. Malayalam is already chosen under Language.',
    },
    {
      title: 'Choose High accuracy, then press Transcribe',
      text: 'Standard is not worth using: it got about 126 wrong words in 100 and often wrote the wrong script. High accuracy got about 114. We did not measure Best accuracy for Malayalam.',
      browser: {
        text: 'Standard is not worth using: it got about 126 wrong words in 100 and often wrote the wrong script. High accuracy got about 114; pick it if your device offers it (a choice it cannot run is greyed out, with the reason), as a larger first-time download. We did not measure Best accuracy for Malayalam.',
      },
    },
    {
      title: 'Follow the progress',
      text: 'Lines appear with their times while the file is processed. Enhance audio and Skip silence & music are on by default, and the second helps against lines made up in quiet parts.',
      browser: {
        text: 'Lines appear with their times while the file is processed. Enhance audio and Skip silence & music are on by default, and the second helps against lines made up in quiet parts. The first time, your browser also downloads the speech model once and keeps it for later.',
      },
    },
    {
      title: 'Check every line with the audio, then download',
      text: 'Replay each line from its time and correct it in the editor, starting with the lines marked as unsure. Then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Malayalam transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. Downloads keep the transcript as it came out, and the text formats are saved as UTF-8.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Malayalam text to correct, quote and paste' },
    { name: 'SRT', use: 'Malayalam subtitles for players and editors, once corrected' },
    { name: 'VTT', use: 'Malayalam subtitles for web video, once corrected' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for the best Malayalam result',
  tips: [
    {
      title: 'Leave the language on Malayalam.',
      text: 'The page opens with it chosen. On auto-detect, a clip that begins with music or an English word can be taken for another language and the text then comes out in the wrong script.',
    },
    {
      title: 'Use a short clip with one voice.',
      text: 'Our test clips were single sentences read aloud by one person, so a clean recording of one speaker is the nearest case to what we measured.',
    },
    {
      title: 'Put names and key terms in the vocabulary hint.',
      text: 'Under More options, type the names of people and places and any technical words in Malayalam letters, spelled as you want them. For a language this weak the hint may not rescue a name, so check it anyway.',
    },
    {
      title: 'Open Malayalam files in a font that has the letters.',
      text: 'TXT, SRT, VTT and Markdown are saved as UTF-8. If a player shows boxes or broken letters, choose a font that includes Malayalam: older software can draw chillu letters and joined consonants badly.',
      browser: {
        text: 'TXT, SRT, VTT and Markdown are saved as UTF-8. If a player shows boxes or broken letters, choose a font that includes Malayalam: older software can draw chillu letters and joined consonants badly. For a PDF, your browser opens its print window: choose Save as PDF there.',
      },
    },
  ],

  faqs: [
    {
      question: 'Can I convert Malayalam audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer.',
      },
    },
    {
      question: 'How accurate is Malayalam speech to text?',
      answer:
        'Poor. On 20 clean clips, High accuracy got about 114 wrong words in 100 and Standard about 126, more mistakes than there were words. Use the result as a rough draft with times, never as a finished text.',
    },
    {
      question: 'Should I choose Standard or High accuracy for Malayalam?',
      answer:
        'High accuracy, although both are weak: about 114 wrong words in 100 against about 126. In the three clips we looked at, Standard wrote English, Devanagari letters (as used for Hindi) or Roman letters instead of Malayalam script. We did not measure Best accuracy for Malayalam, so compare it with High accuracy on a short clip if your device offers it.',
    },
    {
      question: 'Why does Malayalam do so badly in the test?',
      answer:
        'Models like these learn from recordings found on the internet, and as far as we know there is much less Malayalam in them than Spanish or English. Long words and a script where one small sign changes the word probably make it harder. Our clips were already clean, so a cleaner recording will not make the text accurate.',
    },
    {
      question: 'Can I get English text from Malayalam audio?',
      answer:
        'You can choose Translate to English in More options, but we did not measure it for Malayalam. It uses the same model, which is weak in Malayalam, so treat any English as a guess about the topic, not a translation.',
    },
  ],

  links: [
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'How we test each language, which is the method behind the Malayalam figures on this page.',
    },
    {
      label: 'How to get a more accurate transcript',
      path: '/guides/accurate-transcripts',
      note: 'Clean audio, the right language, the quality level and a vocabulary hint are what you can change. For Malayalam they may help, but they will not make the text accurate.',
    },
    {
      label: 'WhatsApp voice message to text',
      path: '/whatsapp-voice-message-to-text',
      note: 'Steps for saving a voice message from a WhatsApp chat, so that a short Malayalam clip can be added here.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Once a Malayalam reader has corrected every line, this shows how to put the SRT or VTT file on a video.',
    },
  ],
};
