/* サムネイル・アナウンス・写真・申込みフォーム・料金はここで変更できます。photos 内の src は、写真を用意するまで空欄のままで構いません。 */
window.HIYOSHI_CONFIG = {
  siteUrl: 'https://matsu02.github.io/touzen.hiyoshi/',
  // 変更後に node scripts/update-thumbnail.mjs を実行し、生成されたHTMLも公開してください。
  thumbnail: {
    src: 'assets/photos/hero.jpg',
    alt: '日吉同好会のイメージ'
  },
  // この配列にアナウンスを追加します。表示するものがなければ [] にします。
  announcements: [
    {
      date: '2026-09-23', // 表示する最終日。日本時間でこの日が終わるまで表示します。
      text: 'テストです' // 日付・本文のどちらかが空欄の項目は表示しません。
    },
    {
      date: '2026-12-22',
      text: '12月22日(火)は忘年会です。'
    },
    {
      date: '2026-12-16',
      text: '12月第3週は、私の仕事の関係で稽古お休みです。ご注意ください。'
    },
    {
      date: '2027-01-06',
      text: '2027年の稽古はじめは1月5日(火)となります。第4週は、私の仕事の関係で稽古お休みです。ご注意ください。'
    },
    {
      date: '2027-02-28',
      text: '2月のスケジュールが決まりました。後半に稽古がないのはミスではなく、私の仕事の関係です。ご了承ください。'
    }
  ],
  contactFormUrl: 'https://www.touzen.jp/contact/for_club',
  participationFee: '1,000円',
  feeNote: '当日会場にてお支払いください。現金またはPayPayでお願いします。',
  calendarId: '289dd5e101d694cb0976ec8f41f5404c6baa88aa47dc00cafab9a34f49f03709@group.calendar.google.com',
  calendarDataUrl: 'data/calendar.json',
  paymentUrl: '',
  legalUrl: 'tokushoho.html',
  photos: {
    hero: { src: 'assets/photos/hero.jpg', alt: '日吉同好会のイメージ', position: '50% 50%' },
    // 独り・対人の候補は assets/photos/solo/・pair/ に追加。src は読込失敗時の予備画像。
    solo: { src: 'assets/photos/solo03.jpg', alt: '姿勢と動きを丁寧に確かめる独り稽古', position: '50% 50%' },
    pair: { src: 'assets/photos/duo.jpg', alt: '相手と力をやり取りしながら確かめる対人稽古', position: '50% 20%' },
    instructor: { src: 'assets/photos/instructor.png', alt: '刀禅日吉同好会主宰 松浦壮', position: '50% 35%' }
  }
};
