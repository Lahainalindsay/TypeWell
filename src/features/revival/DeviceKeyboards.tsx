import { Laptop, Monitor, Smartphone } from 'lucide-react';
import styles from '../../../app/language-revival/[language]/guide.module.css';
import { writingNotes } from './pathways';

const layouts: Record<string, [name: string, keymanId: string, sample?: string]> = {
  hawaiian: ['Hawaiian Basic', 'basic_kbdhaw'],
  maori: ['Maori Basic', 'basic_kbdmaori'],
  cherokee: ['Cherokee Nation Basic', 'basic_kbdcher', 'Ꭰ Ꮒ Ꭶ Ꮣ Ꮳ Ꮃ Ꭹ · ꭰ ꮒ ꭶ'],
  basque: ['Spanish Basic', 'basic_kbdsp', 'ñ Ñ Euskara'],
  welsh: ['Cymraeg Fodern', 'cymraeg_fodern', 'â ŵ ŷ Â Ŵ Ŷ ’'],
  irish: ['United States-International Basic', 'basic_kbdusx'],
  'scottish-gaelic': ['Gaelic Basic', 'basic_kbdgae'],
  manx: ['United States-International Basic', 'basic_kbdusx', 'Gaelg ç çh'],
  'taiwanese-taigi': ['PhahTaigi POJ', 'taigi_poj', 'â ū ō u̍ o͘ ⁿ'],
  'sorani-kurdish': ['Central Kurdish Basic', 'basic_kbdkurd'],
};

const platforms = [
  {
    name: 'iPhone & iPad', icon: Smartphone,
    setup: 'Install Keyman from the App Store, then open the layout page on your device and choose Install keyboard. In Settings → General → Keyboard → Keyboards → Add New Keyboard, add Keyman.',
    switch: 'In the test, use the globe key to select Keyman. Hold the Keyman globe and choose the installed layout.',
    help: 'https://help.keyman.com/products/iphone-and-ipad/',
  },
  {
    name: 'Android', icon: Smartphone,
    setup: 'Install Keyman from Google Play and add the layout from its Install keyboard link. Enable Keyman under the phone’s on-screen keyboard settings.',
    switch: 'While typing, use Android’s input-method picker to switch to Keyman, then choose the installed layout from its language menu.',
    help: 'https://help.keyman.com/products/android/',
  },
  {
    name: 'macOS', icon: Laptop,
    setup: 'Install Keyman for macOS, then open the layout’s downloaded keyboard package to add it in Keyman Configuration.',
    switch: 'Select Keyman from the macOS Input menu and choose the installed layout from that menu.',
    help: 'https://help.keyman.com/products/mac/',
  },
  {
    name: 'Windows', icon: Monitor,
    setup: 'Install Keyman for Windows. Download the layout from its Install keyboard link and open the package to add it.',
    switch: 'Open the Keyman icon in the taskbar notification area and select the installed layout.',
    help: 'https://help.keyman.com/products/windows/',
  },
];

export default function DeviceKeyboards({ id }: { id: string }) {
  const [name, keymanId, sample] = layouts[id];
  return <>
    <div className={styles.deviceGuides}>
      {platforms.map(({ name: platform, setup, switch: switchLayout, help, icon: Icon }, index) => <details key={platform} name={`${id}-device`} open={index === 0}>
        <summary><Icon size={18} aria-hidden="true" /> {platform}</summary>
        <p><strong>Layout</strong> {name}</p>
        <ol><li>{setup}</li><li>{switchLayout}</li></ol>
        <p>Try <bdi>{sample ?? writingNotes[id].sample}</bdi> in the unscored field below.</p>
        <p><a href={help}>Keyman setup and switching help for {platform}</a></p>
      </details>)}
    </div>
    {id === 'cherokee' && <p>Start with <a href="https://language.cherokee.gov/fonts-and-keyboards/cherokee-keyboards/">Cherokee Nation’s device instructions</a>. Its direct syllabary layout maps keys to Cherokee symbols. A phonetic layout converts Latin keystrokes into Cherokee syllabary as you type. The scored passage uses uppercase Ꭰ–Ᏽ. The drill also includes lowercase, such as ꭰ. Verify both cases in the field below. Some layouts expose only uppercase, which works for the passage but leaves the lowercase portion of the drill unavailable.</p>}
    <p>Keyman documents a <a href={`https://keyman.com/keyboards/${keymanId}`}>{name}</a> layout for the four platforms below. Use the keyboard provider’s layout chart to check the required marks and capitals. On devices with an existing compatible layout, try the same character check before installing anything.</p>
    {id === 'welsh' && <p>The passage includes a curly apostrophe (’). Check it separately from the straight apostrophe. On a touch keyboard that offers it, hold the apostrophe key and select ’. On desktop, check the layout’s punctuation layer or the system character picker before starting.</p>}
    <p className={styles.note}>These instructions are based on provider documentation. Native keyboards and keyboard packages were not tested on physical devices for this guide.</p>
  </>;
}
