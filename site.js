/* Ezy-Innovation: languages, packages guide, FAQ and scroll effects (uses fx-kit.js). */
const { FX, $, $$ } = MZFX;
const WA = '601137500551';
const L3 = (en, ms, zh) => ({ en, ms, zh });

// Bahasa Melayu and 中文 for every element marked data-k (English stays in the HTML)
const K = {
  nav1: ['Pakej', '配套'], nav2: ['Perkhidmatan', '服务'], nav3: ['Gaji', '薪资'], nav4: ['Kenapa kami', '为何选择我们'], nav5: ['Soalan lazim', '常见问题'], contact: ['Hubungi kami', '联系我们'],
  h0: ['Perakaunan & gaji untuk PKS Malaysia', '为马来西亚中小企业提供会计与薪资服务'],
  h1: ['Perakaunan yang ezy, untuk setiap peringkat perniagaan', '轻松会计，陪你走过每个生意阶段'],
  h2: ['Akauntan profesional dan eksekutif korporat menguruskan akaun, gaji dan pematuhan anda: bulanan, suku tahunan atau tahunan, mengikut cara perniagaan anda berjalan.', '专业会计师与企业秘书团队，为你处理账目、薪资与法规申报：按月、按季或按年，配合你的生意运作。'],
  h3: ['Cari pakej anda', '找适合的配套'], h4: ['Konsultasi percuma', '免费咨询'], h5: ['Laporan bulanan', '每月报表'], h6: ['Gaji telah dihantar', '薪资已申报'],
  st1: ['Akaun anda seimbang. Setiap bulan.', '账目清楚平衡，每个月都是。'], st2: ['Laporan, penyesuaian bank dan pertemuan bersemuka setiap suku tahun.', '报表、银行对账，每季一次面对面会议。'],
  p0: ['Pakej perakaunan', '会计配套'], p1: ['Pilih pakej yang sesuai dengan peringkat anda', '选择适合你现阶段的配套'],
  p2: ['Semua pakej termasuk laporan kewangan dan pertemuan bersemuka setiap suku tahun. Harga bergantung pada jumlah transaksi anda. WhatsApp kami untuk sebut harga.', '所有配套都包含财务报表及每季面对面会议。价格视交易量而定，WhatsApp 我们获取报价。'],
  c1f: ['Untuk perniagaan baharu dan muda', '适合新创及起步中的生意'], c1n: ['Kecil', '小型'],
  c1s: ['Perniagaan baharu atau muda, perniagaan yang tidak berdaftar SST, dan keperluan simpan kira yang mudah.', '新创或起步中的生意、未注册 SST 的生意，以及简单的记账需求。'],
  c2f: ['Untuk perniagaan yang mantap', '适合已稳定的生意'], c2n: ['Sederhana', '中型'],
  c2s: ['Perniagaan berdaftar SST yang perlukan perkhidmatan bulanan, perakaunan lebih kompleks, atau mahu memahami maklumat kewangan mereka.', '已注册 SST、需要每月服务、账目较复杂，或想看懂自己财务状况的生意。'],
  c3f: ['Untuk perniagaan yang berkembang', '适合成长中的生意'], c3n: ['Lanjutan', '进阶'],
  c3s: ['Perniagaan berdaftar SST yang mantap dan berkembang, dengan perakaunan kompleks, yang mahu mengurus kewangan secara proaktif.', '已稳定且持续成长、已注册 SST、账目复杂，并希望主动管理财务的生意。'],
  pop: ['Popular', '热门'], rep: ['Laporan kewangan', '财务报表'],
  i1: ['Kunci kira-kira', '资产负债表'], i2: ['Penyata pendapatan', '损益表'], i3: ['Penyesuaian bank', '银行对账'], i4: ['Umur penghutang dagangan', '应收账款账龄'], i5: ['Umur pemiutang dagangan', '应付账款账龄'], i6: ['Pertemuan bersemuka setiap suku tahun', '每季面对面会议'],
  sf: ['Sesuai untuk', '适合'], quote: ['Dapatkan sebut harga', '获取报价'],
  q0: ['Tak pasti yang mana? Jawab 3 soalan ringkas.', '不确定选哪个？回答 3 个简单问题。'], q1: ['Kami cadangkan pakej permulaan, kemudian sahkan yang terbaik semasa berbincang.', '我们先推荐一个起步配套，谈过之后再确认最合适的。'],
  q2: ['Adakah perniagaan anda berdaftar SST?', '你的生意有注册 SST 吗？'], q3: ['Adakah anda perlukan perkhidmatan perakaunan bulanan?', '你需要每月的会计服务吗？'], q4: ['Adakah perniagaan anda berkembang dan mahu mengurus kewangan secara proaktif?', '生意在成长，想主动管理财务吗？'],
  yes: ['Ya', '是'], no: ['Tidak', '否'], q5: ['Cadangan permulaan:', '建议起步配套：'], q6: ['Tanya tentang pakej ini', '咨询这个配套'],
  s0: ['Perkhidmatan kami', '我们的服务'], s1: ['Segala-galanya di sebalik angka anda', '你数字背后的一切'], s2: ['Kami bekerja dengan syarikat pelbagai saiz dalam banyak industri.', '我们服务各种规模、各个行业的公司。'],
  sa: ['Perakaunan', '会计'], sad: ['Perkhidmatan perakaunan bulanan, suku tahunan atau tahunan, disesuaikan dengan keperluan perniagaan anda.', '按月、按季或按年的会计服务，按你的生意需要定制。'], sa1: ['Simpan kira', '记账'],
  spd: ['Gaji HR secara luar: pilihan kos efektif untuk PKS yang sedang berkembang atau menyusun semula.', '外包人事薪资：适合正在扩张或重组的中小企业，省钱又省心。'],
  sb: ['Penyelesaian perniagaan', '商业方案'], sbd: ['Perkhidmatan nilai tambah untuk mengukuhkan perniagaan dan mengurangkan risiko.', '增值服务，帮助巩固生意、降低风险。'],
  sb1: ['Pengurusan risiko cukai', '税务风险管理'], sb2: ['Pemeriksaan kesihatan akaun', '账目健康检查'], sb3: ['Penilaian kewangan', '财务评估'],
  pp0: ['Pakej gaji', '薪资配套'], pp1: ['Gaji dan pemfailan berkanun, diuruskan', '薪资与法定申报，交给我们'],
  pp2: ['Dari pekerja pertama hingga pasukan yang berkembang, kami sediakan akaun dan pastikan gaji serta penghantaran tepat pada masanya.', '从第一位员工到不断壮大的团队，我们帮你开好户口，按时处理薪资与申报。'],
  pp3: ['Tanya tentang gaji', '咨询薪资服务'], pdone: ['siap', '已完成'],
  pl1: ['Gaji bulanan', '每月薪资'], pl2: ['Perkhidmatan pembayaran gaji bulanan', '每月发薪服务'], pl3: ['Pemfailan dan penghantaran Borang E', '填写并提交 E 表格'], pl4: ['Penyediaan Borang EA', '准备 EA 表格'],
  pl5: ['Permohonan akaun KWSP', 'EPF 公积金户口申请'], pl6: ['Permohonan akaun PERKESO', 'SOCSO 社险户口申请'], pl7: ['Permohonan akaun SIP', 'EIS 就业保险户口申请'], pl8: ['Permohonan akaun PCB / MTD dalam talian', '线上 PCB / MTD 户口申请'],
  f0: ['Angka-angkanya', '用数字说话'], f1: ['Kenapa PKS bekerja dengan kami', '中小企业为何选择我们'],
  f2: ['tahun pengalaman dalam perakaunan dan perkhidmatan korporat', '年会计与企业服务经验'], f3: ['pakej: Kecil, Sederhana dan Lanjutan, dari permulaan hingga berkembang', '种配套：小型、中型、进阶，从起步到成长'],
  f4: ['industri yang kerap kami layani, dari runcit hingga pembuatan', '个常服务的行业，从零售到制造'], f5: ['pertemuan bersemuka setahun untuk meneliti angka anda', '次面对面会议（每年），和你一起看数字'],
  in0: ['Industri yang kami layani', '服务行业'], in1: ['Dibina untuk banyak industri', '适合各行各业'],
  w0: ['Kenapa pilih kami', '为何选择我们'], w1: ['Perakaunan yang terasa ezy', '让会计变得轻松'],
  w2: ['Penyelesaian tersuai', '量身定制'], w2d: ['Perkhidmatan mengikut keperluan khusus anda.', '按你的具体需要安排服务。'],
  w3: ['Pasukan berpengalaman', '经验丰富的团队'], w3d: ['Lebih 10 tahun dalam industri, dengan penyelesaian praktikal.', '10 年以上行业经验，方案务实。'],
  w4: ['Berpandukan penyelesaian', '以解决问题为本'], w4d: ['Terlatih menyelesaikan cabaran dan mencadangkan cara yang lebih baik.', '擅长解决难题，并建议更好的做法。'],
  w5: ['Ketenangan fikiran sepenuhnya', '完全安心'], w5d: ['Perkhidmatan bulanan, suku tahunan atau tahunan, disesuaikan untuk anda.', '按月、按季或按年服务，为你定制。'],
  w6: ['Pasukan yang responsif.', '回复迅速的团队。'], w6d: ['Sokongan yang pantas dan interaktif bila-bila anda ada soalan.', '有问题随时问，及时互动支援。'],
  fq1: ['Soalan lazim', '常见问题'], fq2: ['Tak jumpa jawapan? Tanya kami di WhatsApp dan kami akan balas secepat mungkin.', '找不到答案？在 WhatsApp 问我们，我们会尽快回复。'], fq3: ['Tanya soalan', '提问'],
  ct1: ['Kurangkan masa dengan kertas kerja, lebihkan masa membesarkan perniagaan.', '少花时间在文书上，多花时间发展生意。'], ct2: ['Tempah konsultasi percuma', '预约免费咨询'],
  ft1: ['Akauntan profesional dan eksekutif korporat', '专业会计师与企业秘书'], ft2: ['Laman web oleh', '网站制作：'], ft3: ['Maklumat di halaman ini adalah umum dan bukan nasihat cukai atau undang-undang.', '本页资料仅供一般参考，并非税务或法律意见。'],
};
$$('[data-k]').forEach(el => { const v = K[el.dataset.k]; if (!el.hasAttribute('data-en')) el.setAttribute('data-en', el.innerHTML); if (v) { el.setAttribute('data-ms', v[0]); el.setAttribute('data-zh', v[1]); } });

const PK = { Small: L3('Small', 'Kecil', '小型'), Medium: L3('Medium', 'Sederhana', '中型'), Advance: L3('Advance', 'Lanjutan', '进阶') };
const MSG = {
  hello: L3("Hi Ezy-Innovation, I'd like to ask about your accounting services.", 'Hi Ezy-Innovation, saya nak tanya tentang perkhidmatan perakaunan anda.', '你好 Ezy-Innovation，我想咨询会计服务。'),
  consult: L3("Hi Ezy-Innovation, I'd like a free consultation.", 'Hi Ezy-Innovation, saya mahu konsultasi percuma.', '你好 Ezy-Innovation，我想预约免费咨询。'),
  payroll: L3("Hi, I'd like to ask about your payroll package.", 'Hi, saya nak tanya tentang pakej gaji anda.', '你好，我想咨询薪资配套。'),
  question: L3('Hi Ezy-Innovation, I have a question.', 'Hi Ezy-Innovation, saya ada soalan.', '你好 Ezy-Innovation，我有个问题。'),
  pk: L3("Hi, I'm interested in the {p} accounting package.", 'Hi, saya berminat dengan pakej perakaunan {p}.', '你好，我对{p}会计配套有兴趣。'),
};
const IND = [L3('Shared service centres', 'Pusat perkhidmatan berkongsi', '共享服务中心'), L3('Trading', 'Perdagangan', '贸易'), L3('Service providers', 'Penyedia perkhidmatan', '服务业'), L3('Engineering', 'Kejuruteraan', '工程'), L3('Manufacturing', 'Pembuatan', '制造'), L3('Finance', 'Kewangan', '金融'), L3('Construction', 'Pembinaan', '建筑'),
  L3('Pharmaceutical', 'Farmaseutikal', '制药'), L3('Property', 'Hartanah', '房地产'), L3('Retail', 'Runcit', '零售'), L3('Technology', 'Teknologi', '科技'), L3('Healthcare', 'Penjagaan kesihatan', '医疗保健'), L3('Hospitality', 'Hospitaliti', '酒店与餐饮')];
const FAQ = [
  [L3('What is included in each accounting package?', 'Apa yang termasuk dalam setiap pakej perakaunan?', '每个会计配套包含什么？'),
   L3('All packages include a balance sheet, income statement, bank reconciliation and a quarterly face-to-face meeting. Medium and Advance also include trade receivable ageing and trade payable ageing reports.', 'Semua pakej termasuk kunci kira-kira, penyata pendapatan, penyesuaian bank dan pertemuan bersemuka setiap suku tahun. Sederhana dan Lanjutan juga termasuk laporan umur penghutang dan pemiutang dagangan.', '所有配套都包含资产负债表、损益表、银行对账及每季面对面会议。中型与进阶配套另含应收与应付账款账龄报告。')],
  [L3('Which package is right for my business?', 'Pakej mana yang sesuai untuk perniagaan saya?', '哪个配套适合我的生意？'),
   L3('Small suits new or young businesses that are not SST-registered with straightforward bookkeeping. Medium suits established, SST-registered businesses that need a monthly service. Advance suits growing businesses with complex accounting that want to manage their finances proactively. Use the 3-question guide above, or WhatsApp us and we will recommend one.', 'Kecil sesuai untuk perniagaan baharu yang tidak berdaftar SST dengan simpan kira mudah. Sederhana sesuai untuk perniagaan mantap berdaftar SST yang perlukan perkhidmatan bulanan. Lanjutan sesuai untuk perniagaan berkembang dengan perakaunan kompleks. Gunakan panduan 3 soalan di atas, atau WhatsApp kami untuk cadangan.', '小型适合未注册 SST、记账简单的新创生意；中型适合已注册 SST、需要每月服务的稳定生意；进阶适合账目复杂、想主动管理财务的成长型生意。可用上方的 3 题小测，或 WhatsApp 我们推荐。')],
  [L3('How much do your services cost?', 'Berapakah kos perkhidmatan anda?', '服务收费多少？'),
   L3('Fees depend on your number of transactions, how often you need the service (monthly, quarterly or yearly) and which reports you need. WhatsApp us with a short description of your business for a quote.', 'Yuran bergantung pada jumlah transaksi, kekerapan perkhidmatan (bulanan, suku tahunan atau tahunan) dan laporan yang diperlukan. WhatsApp kami dengan penerangan ringkas perniagaan anda untuk sebut harga.', '收费视交易量、服务频率（按月、按季或按年）及所需报表而定。WhatsApp 我们简单介绍你的生意，即可获取报价。')],
  [L3('Can I choose monthly, quarterly or yearly service?', 'Bolehkah saya pilih perkhidmatan bulanan, suku tahunan atau tahunan?', '可以选按月、按季或按年服务吗？'),
   L3('Yes. Our accounting services can be provided monthly, quarterly or yearly, and customised to your business needs.', 'Ya. Perkhidmatan perakaunan kami boleh diberikan secara bulanan, suku tahunan atau tahunan, dan disesuaikan dengan keperluan anda.', '可以。我们的会计服务可按月、按季或按年提供，并按你的需要定制。')],
  [L3('What does the payroll package cover?', 'Apa yang diliputi pakej gaji?', '薪资配套包含什么？'),
   L3('Monthly payroll, monthly salary payment services, filing and submission of Form E, preparation of Form EA, and EPF, SOCSO, EIS and online PCB/MTD account applications.', 'Gaji bulanan, perkhidmatan pembayaran gaji bulanan, pemfailan Borang E, penyediaan Borang EA, serta permohonan akaun KWSP, PERKESO, SIP dan PCB/MTD dalam talian.', '每月薪资、每月发薪服务、E 表格申报、EA 表格准备，以及 EPF、SOCSO、EIS 与线上 PCB/MTD 户口申请。')],
  [L3('I just hired my first employee. Can you help register EPF, SOCSO and EIS?', 'Saya baru ambil pekerja pertama. Bolehkah anda bantu daftar KWSP, PERKESO dan SIP?', '我刚请了第一位员工，可以帮忙注册 EPF、SOCSO 和 EIS 吗？'),
   L3('Yes. Our payroll package includes EPF, SOCSO, EIS and online PCB/MTD account applications, so you can get set up correctly from the start.', 'Ya. Pakej gaji kami termasuk permohonan akaun KWSP, PERKESO, SIP dan PCB/MTD dalam talian, supaya semuanya betul dari awal.', '可以。薪资配套包含 EPF、SOCSO、EIS 及线上 PCB/MTD 户口申请，让你一开始就设置正确。')],
  [L3('What are your business solutions?', 'Apakah penyelesaian perniagaan anda?', '你们的商业方案是什么？'),
   L3('Value-added services including tax risk management, an accounting health check and financial assessment, to help you spot risks early and make better decisions.', 'Perkhidmatan nilai tambah termasuk pengurusan risiko cukai, pemeriksaan kesihatan akaun dan penilaian kewangan, untuk kesan risiko awal dan buat keputusan lebih baik.', '增值服务，包括税务风险管理、账目健康检查及财务评估，帮你及早发现风险、做出更好的决定。')],
  [L3('Which industries do you work with?', 'Industri apa yang anda layani?', '你们服务哪些行业？'),
   L3('We regularly serve shared service centres, trading, service providers, engineering, manufacturing, finance, construction, pharmaceutical, property, retail, technology, healthcare and hospitality businesses.', 'Kami kerap melayani pusat perkhidmatan berkongsi, perdagangan, penyedia perkhidmatan, kejuruteraan, pembuatan, kewangan, pembinaan, farmaseutikal, hartanah, runcit, teknologi, penjagaan kesihatan dan hospitaliti.', '我们常服务共享服务中心、贸易、服务业、工程、制造、金融、建筑、制药、房地产、零售、科技、医疗保健及酒店餐饮业。')],
  [L3('Can I switch to you from my current accountant?', 'Bolehkah saya bertukar kepada anda dari akauntan sekarang?', '可以从现在的会计师转过来吗？'),
   L3('Yes. Talk to us about your current records and timeline, and we will advise on the handover and what documents we need.', 'Boleh. Beritahu kami tentang rekod dan jadual anda sekarang, dan kami akan nasihatkan proses serahan serta dokumen yang diperlukan.', '可以。告诉我们你现有的记录和时间安排，我们会建议交接方式及所需文件。')],
  [L3('What documents do I need to get started?', 'Dokumen apa yang saya perlukan untuk bermula?', '开始需要哪些文件？'),
   L3('Usually your company registration details, bank statements, sales and purchase invoices, and receipts for expenses. We will give you a simple checklist when we start.', 'Biasanya butiran pendaftaran syarikat, penyata bank, invois jualan dan belian, serta resit perbelanjaan. Kami akan beri senarai semak ringkas semasa bermula.', '通常是公司注册资料、银行月结单、销售与采购发票，以及开支收据。开始时我们会给你一份简单清单。')],
  [L3('How do I get started?', 'Bagaimana untuk bermula?', '怎样开始？'),
   L3('WhatsApp us at 011-3750 0551 with a short description of your business. We will arrange a free consultation and recommend the right package.', 'WhatsApp kami di 011-3750 0551 dengan penerangan ringkas perniagaan anda. Kami akan atur konsultasi percuma dan cadangkan pakej yang sesuai.', 'WhatsApp 011-3750 0551 简单介绍你的生意，我们会安排免费咨询并推荐合适的配套。')],
];
const wa = t => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const sw = s => (window.MZ_SWAP ? window.MZ_SWAP(s) : s);
const st = { sst: 0, mon: 0, grow: 0 };
let pick = 'Small';

const I = MZFX.i18n({ key: 'ezyLang', onRender: () => {
  const t = o => sw(I.t(o));
  $('#faqlist').innerHTML = FAQ.map(([q, a]) => `<details><summary>${esc(t(q))}<i>+</i></summary><p>${esc(t(a))}</p></details>`).join('');
  const row = list => list.concat(list).map(x => `<span>${esc(t(x))}</span>`).join('');
  $('#mq1').innerHTML = row(IND.slice(0, 7)); $('#mq2').innerHTML = row(IND.slice(7));
  $('#indText').textContent = IND.map(t).join(', ');
  $$('.wa-link').forEach(a => a.href = wa(t(MSG[a.dataset.msg || 'hello'])));
  $$('.pk-link').forEach(a => a.href = wa(t(MSG.pk).replace('{p}', t(PK[a.dataset.p]))));
  rec();
}, onChange: () => initFX() });

function rec() {
  pick = (st.sst || st.mon) ? (st.grow ? 'Advance' : 'Medium') : 'Small';
  $('#rec').textContent = I.t(PK[pick]);
  $('#recbtn').href = wa(sw(I.t(MSG.pk)).replace('{p}', I.t(PK[pick])));
  $$('.card').forEach(c => c.classList.toggle('pick', c.dataset.pk === pick));
}
$$('.tog').forEach(t => t.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
  t.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); st[t.dataset.q] = +b.dataset.v; rec(); }));

let ctx = null, ticks = null;
function initFX() {
  if (ctx) ctx.revert();
  if (!FX) return;
  const zh = I.lang === 'zh';
  ctx = gsap.context(() => {
    const mm = gsap.matchMedia();
    // load: headline sets word by word, the photo and slips settle in
    MZFX.kinetic('#heroH', { stagger: zh ? .045 : .07, delay: .15 });
    gsap.from('.hero .note, .hero .lead, .hero .ctas', { y: 20, opacity: 0, duration: .9, stagger: .1, ease: 'power3.out', delay: .5 });
    gsap.from('#frame', { y: 60, opacity: 0, rotate: 2, duration: 1.2, ease: 'expo.out', delay: .25 });
    gsap.from('.slip', { scale: 0, opacity: 0, duration: .7, stagger: .12, ease: 'back.out(2)', delay: .9 });

    // hero pinned: slips drift (parallax), copy lifts, zoom through the photo, a red stamp ring opens onto the navy page
    const tl = gsap.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: '+=150%', scrub: .8, pin: true } });
    $$('.slip').forEach(s => tl.to(s, { y: -innerHeight * .45 * +s.dataset.speed, x: 70 * +s.dataset.speed, rotate: 12 * +s.dataset.speed, opacity: 0, ease: 'none', duration: .45 }, 0));
    tl.to('.hero-copy', { y: -110, opacity: 0, ease: 'power1.in', duration: .3 }, 0)
      .to('#frame', { scale: innerWidth > 900 ? 2.8 : 2.2, xPercent: innerWidth > 900 ? -25 : 0, ease: 'power2.in', duration: .6 }, .05)
      .fromTo('#ring', { opacity: 0, width: 10, height: 10 }, { opacity: 1, width: Math.hypot(innerWidth, innerHeight) * 2.2, height: Math.hypot(innerWidth, innerHeight) * 2.2, ease: 'power2.inOut', duration: .45 }, .5)
      .fromTo('#stamp', { clipPath: 'circle(0% at 50% 55%)' }, { clipPath: 'circle(150% at 50% 55%)', ease: 'power2.inOut', duration: .45 }, .5)
      .from('#stampH .wi', { yPercent: 120, stagger: zh ? .015 : .03, duration: .25, ease: 'power3.out' }, .74)
      .from('#stamp p', { opacity: 0, y: 16, duration: .15 }, .88);

    // packages: cards pop in, report bars fill with the scroll
    gsap.from('.card', { scale: .82, y: 40, opacity: 0, rotate: i => (i - 1) * 2.5, stagger: .12, duration: .8, ease: 'back.out(1.6)', scrollTrigger: { trigger: '#cards', start: 'top 82%' } });
    $$('.mini .rows div').forEach(d => gsap.fromTo(d, { '--f': 0 }, { '--f': 1, ease: 'none', scrollTrigger: { trigger: d, start: 'top 92%', end: 'top 55%', scrub: .5 } }));
    gsap.from('#quiz', { y: 50, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '#quiz', start: 'top 85%' } });
    MZFX.reveals('.head');

    // services: vertical scroll moves the row sideways; photos zoom gently, cards pop in
    const track = $('#strack'), hs = MZFX.horizontal('#swrap', track);
    gsap.to('#sbar', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '#swrap', start: () => 'top ' + MZFX.hb() + 'px', end: () => '+=' + Math.max(0, track.scrollWidth - innerWidth), scrub: true, invalidateOnRefresh: true } });
    $$('.sv').forEach(c => {
      gsap.from(c, { scale: .85, opacity: 0, rotate: 2, duration: .7, ease: 'back.out(1.5)', scrollTrigger: { trigger: c, containerAnimation: hs, start: 'left 92%', toggleActions: 'play none none reverse' } });
      gsap.fromTo(c.querySelector('img'), { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: hs, start: 'left right', end: 'right left', scrub: true } });
    });

    // payroll: pinned on desktop; the red pencil ticks one item after another
    const items = $$('.pi'), mark = k => { items.forEach((x, i) => x.classList.toggle('done', i < k)); $('#pcount').textContent = k; };
    mm.add('(min-width: 901px)', () => {
      ScrollTrigger.create({ trigger: '#payPin', start: () => 'center ' + (innerHeight / 2 + MZFX.hb() / 2) + 'px', end: '+=110%', pin: true, anticipatePin: 1, scrub: true,
        onUpdate: self => mark(Math.min(8, Math.floor(self.progress * 9))) });
      gsap.fromTo('#payPh img', { yPercent: -12 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '#payroll', start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    mm.add('(max-width: 900px)', () => {
      ScrollTrigger.create({ trigger: '#plist', start: 'top 75%', end: 'bottom 45%', scrub: true, onUpdate: self => mark(Math.min(8, Math.round(self.progress * 8))) });
    });

    // figures count up with the scroll
    $$('.cnt').forEach(c => { const o = { v: 0 }; gsap.to(o, { v: +c.dataset.to, ease: 'none', onUpdate: () => c.textContent = Math.round(o.v),
      scrollTrigger: { trigger: c.closest('.lr'), start: 'top 90%', end: 'top 55%', scrub: .4 } }); });
    gsap.from('.lr', { x: -40, opacity: 0, stagger: .1, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: '.ledger', start: 'top 80%' } });

    // industries: rows slide opposite ways
    gsap.fromTo('#mq1', { xPercent: 0 }, { xPercent: -30, ease: 'none', scrollTrigger: { trigger: '#ind', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('#mq2', { xPercent: -30 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: '#ind', start: 'top bottom', end: 'bottom top', scrub: true } });

    // why: cards pop in, photos drift inside their frames
    gsap.from('.wc', { scale: .8, opacity: 0, stagger: .09, duration: .7, ease: 'back.out(1.7)', scrollTrigger: { trigger: '#wgrid', start: 'top 85%' } });
    $$('.wc img').forEach(im => gsap.fromTo(im, { yPercent: -14 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: im.closest('.wc'), start: 'top bottom', end: 'bottom top', scrub: true } }));

    // CTA: ink wave, kinetic headline, ticks scatter
    MZFX.liquid($('#wavePath'), '#cta', { h: 100, waves: 2.5, amp: 34 });
    MZFX.kinetic('#ctaH', { trigger: '#cta', start: 'top 70%', stagger: zh ? .03 : .06 });
    ScrollTrigger.create({ trigger: '#cta', start: 'top 60%', once: true, onEnter: () => ticks && ticks.burst(50) });
  });
  ScrollTrigger.refresh();
}

I.render();
if (!FX) { $('#hdr').classList.add('solid'); $('#wavePath').setAttribute('d', MZFX.wavePath(1, 100)); $('#pcount').textContent = 8; $$('.cnt').forEach(c => c.textContent = c.dataset.to); }
MZFX.blob($('#blobPath'), { r: 72, amp: 12, speed: .008 });
MZFX.particles($('#receipts'), { shape: 'rect', colors: ['#ffffff', '#f7f3e3', '#dfe7e1'], count: innerWidth < 640 ? 10 : 20, dir: 'down', size: [7, 13], speed: .45, alpha: .95 });
ticks = MZFX.particles($('#ticks'), { shape: 'spark', colors: ['#c2413a', '#f3dc5b', '#eef1ea'], count: 0, size: [3, 6], burstFrom: [.5, 1] });
$('#yr').textContent = new Date().getFullYear();
$('#burger').onclick = () => $('#menu').classList.toggle('open');
$$('#menu a').forEach(a => a.addEventListener('click', () => $('#menu').classList.remove('open')));
addEventListener('scroll', () => $('#hdr').classList.toggle('solid', !FX || scrollY > 30), { passive: true });
initFX();
addEventListener('load', () => FX && ScrollTrigger.refresh());
