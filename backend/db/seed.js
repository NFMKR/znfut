import bcrypt from 'bcryptjs';
import pool from './connection.js';

async function seedAdmin() {
  const username = process.env.ADMIN_USERNAME || 'admin';
  const password = process.env.ADMIN_PASSWORD || 'admin123';
  const hash = await bcrypt.hash(password, 10);

  await pool.execute(
    'INSERT IGNORE INTO admins (username, password_hash) VALUES (?, ?)',
    [username, hash]
  );

  console.log(`管理员账号已初始化: ${username} / ${password}`);
}

async function seedContent() {
  // 核心业务：4 个业务模块，每个含多语言翻译（en / ja）及关联产品
  const coreBusiness = [
    {
      title: '智能水杯',
      subtitle: '指纹识别智能水杯，安全卫生，防止拿错。',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=A%20colorful%20kids%20smart%20water%20bottle%20with%20fingerprint%20recognition%20lock%20on%20a%20clean%20white%20background%2C%20product%20photography%2C%20soft%20studio%20lighting%2C%20high%20detail&image_size=landscape_4_3',
      translations: {
        en: { title: 'Smart Water Bottles', subtitle: 'Fingerprint-recognized smart water bottles — safe, hygienic, and mix-up proof.' },
        ja: { title: 'スマート水杯', subtitle: '指紋認識スマート水杯、安全・衛生的、取り間違い防止。' },
      },
      products: [
        {
          name: '儿童指纹智能水杯 Pro',
          desc: '配备指纹识别与LED屏，专为3-12岁儿童设计，安全卫生防拿错。',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=A%20premium%20kids%20smart%20water%20bottle%20with%20fingerprint%20lock%20and%20LED%20display%2C%20product%20photography%2C%20clean%20white%20background&image_size=landscape_4_3',
          translations: {
            en: { name: "Kids' Fingerprint Smart Bottle Pro", desc: 'Fingerprint recognition with LED display, designed for kids aged 3-12. Safe, hygienic, mix-up proof.' },
            ja: { name: 'キッズ指紋認識スマート水杯 Pro', desc: '指紋認識とLEDディスプレイを搭載、3-12歳向けに設計。安全・衛生的、取り間違い防止。' },
          },
        },
        {
          name: '儿童智能水杯 Mini',
          desc: '小巧便携设计，适合3-6岁儿童小手握持，轻量易携。',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=A%20compact%20colorful%20kids%20smart%20water%20bottle%2C%20mini%20size%2C%20product%20photography%2C%20clean%20white%20background&image_size=landscape_4_3',
          translations: {
            en: { name: "Kids' Smart Bottle Mini", desc: 'Compact and portable, designed for small hands of kids aged 3-6. Lightweight and easy to carry.' },
            ja: { name: 'キッズスマート水杯 Mini', desc: '小さくて持ち運び便利、3-6歳児の小さな手に適合、軽量で携帯しやすい。' },
          },
        },
        {
          name: '儿童智能水杯 Plus',
          desc: '大容量设计，适合户外活动与上学使用，续航持久。',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=A%20large%20capacity%20kids%20smart%20water%20bottle%20with%20straw%20and%20colorful%20protective%20sleeve%2C%20product%20photography&image_size=landscape_4_3',
          translations: {
            en: { name: "Kids' Smart Bottle Plus", desc: 'Large capacity design, perfect for outdoor activities and school. Long-lasting battery life.' },
            ja: { name: 'キッズスマート水杯 Plus', desc: '大容量設計、アウトドア活動や登校に適し、バッテリー持ちが長い。' },
          },
        },
      ],
    },
    {
      title: '饮水App',
      subtitle: '同步饮水曲线，个性化饮水计划管理。',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Flat%20lay%20of%20a%20smartphone%20showing%20a%20water%20drinking%20tracking%20app%20next%20to%20a%20colorful%20kids%20smart%20water%20bottle%2C%20clean%20minimal%20white%20background%2C%20soft%20studio%20lighting%2C%20product%20photography&image_size=landscape_4_3',
      translations: {
        en: { title: 'Hydration App', subtitle: 'Sync drinking curves and manage personalized hydration plans.' },
        ja: { title: '飲水App', subtitle: '飲水カーブを同期し、パーソナライズされた飲水プランを管理。' },
      },
      products: [
        {
          name: '贝安星饮水App',
          desc: '实时同步水杯饮水数据，AI智能提醒喝水，家长远程查看。',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Smartphone%20screen%20showing%20a%20cute%20water%20drinking%20tracker%20app%20for%20kids%20with%20charts%20and%20rewards%2C%20UI%20mockup%2C%20clean%20white%20background&image_size=landscape_4_3',
          translations: {
            en: { name: 'Bei\'anxing Hydration App', desc: 'Real-time sync with smart bottle, AI smart reminders, remote parent monitoring.' },
            ja: { name: '贝安星飲水App', desc: 'スマート水杯とリアルタイム同期、AI賢い飲水リマインダー、保護者の遠隔確認。' },
          },
        },
        {
          name: '饮水数据云同步服务',
          desc: '多设备数据同步，家长随时随地掌握孩子饮水情况。',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Cloud%20sync%20illustration%20with%20smart%20water%20bottle%20and%20mobile%20app%20connected%20by%20soft%20glowing%20lines%2C%20minimal%20tech%20style&image_size=landscape_4_3',
          translations: {
            en: { name: 'Cloud Sync Service', desc: 'Multi-device data sync. Parents can check kids\' hydration anywhere, anytime.' },
            ja: { name: '飲水データクラウド同期サービス', desc: 'マルチデバイスデータ同期、保護者はいつでもどこでも子どもの飲水状況を確認。' },
          },
        },
      ],
    },
    {
      title: '健康服务',
      subtitle: '喝水任务与奖励机制，培养良好习惯。',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Cheerful%20child%20drinking%20water%20from%20a%20smart%20water%20bottle%20in%20a%20bright%20modern%20living%20room%2C%20lifestyle%20photography%2C%20warm%20natural%20light&image_size=landscape_4_3',
      translations: {
        en: { title: 'Health Services', subtitle: 'Drinking tasks and reward mechanisms to build healthy habits.' },
        ja: { title: '健康サービス', subtitle: '飲水タスクと報酬メカニズムで、良い習慣を育成。' },
      },
      products: [
        {
          name: '个性化饮水计划',
          desc: '根据孩子年龄、体重、季节定制专属饮水方案。',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=A%20weekly%20water%20drinking%20schedule%20planner%20for%20kids%20with%20colorful%20stickers%2C%20flat%20lay%2C%20clean%20white%20background&image_size=landscape_4_3',
          translations: {
            en: { name: 'Personalized Hydration Plan', desc: 'Customized hydration plans based on age, weight, and season.' },
            ja: { name: 'パーソナライズ飲水プラン', desc: '年齢、体重、季節に基づく専用飲水プランを提供。' },
          },
        },
        {
          name: '健康饮水指导',
          desc: '儿童饮水健康科普内容，培养科学饮水习惯。',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Friendly%20illustration%20of%20a%20child%20learning%20healthy%20water%20drinking%20habits%20with%20colorful%20infographics%2C%20clean%20style&image_size=landscape_4_3',
          translations: {
            en: { name: 'Healthy Hydration Guidance', desc: 'Kids\' hydration health education content to build scientific drinking habits.' },
            ja: { name: '健康飲水指導', desc: '子どもの飲水健康に関する啓発コンテンツ、科学的な飲水習慣を育成。' },
          },
        },
        {
          name: '喝水任务奖励系统',
          desc: '完成每日喝水任务赢取徽章，激发孩子喝水兴趣。',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Kids%20reward%20badges%20and%20stars%20for%20drinking%20water%20goals%2C%20colorful%20illustration%2C%20clean%20white%20background&image_size=landscape_4_3',
          translations: {
            en: { name: 'Drinking Task Rewards', desc: 'Earn badges by completing daily drinking tasks. Spark kids\' interest in drinking water.' },
            ja: { name: '飲水タスク報酬システム', desc: '毎日の飲水タスクを完了してバッジを獲得、子どもの飲水への興味を刺激。' },
          },
        },
      ],
    },
    {
      title: '专利技术',
      subtitle: '1项外观专利、2项实用新型专利、1份版权证书。',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Close-up%20of%20patent%20certificates%20and%20innovative%20smart%20water%20bottle%20technology%20on%20a%20clean%20white%20desk%2C%20professional%20product%20photography&image_size=landscape_4_3',
      translations: {
        en: { title: 'Patented Technology', subtitle: '1 design patent, 2 utility model patents, and 1 software copyright.' },
        ja: { title: '特許技術', subtitle: '意匠特許1件、実用新案特許2件、ソフトウェア著作権1件。' },
      },
      products: [
        {
          name: '外观设计专利证书',
          desc: '智能水杯外观设计专利，保护产品独特造型。',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Official%20looking%20industrial%20design%20patent%20certificate%20for%20a%20kids%20smart%20water%20bottle%2C%20professional%20document%20photography&image_size=landscape_4_3',
          translations: {
            en: { name: 'Design Patent Certificate', desc: 'Smart bottle design patent, protecting the unique product form.' },
            ja: { name: '意匠特許証明書', desc: 'スマート水杯の意匠特許、製品の独自形状を保護。' },
          },
        },
        {
          name: '实用新型专利证书',
          desc: '2项实用新型专利，涵盖指纹识别与智能提醒核心技术。',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Official%20looking%20utility%20model%20patent%20certificate%20for%20fingerprint%20lock%20water%20bottle%2C%20professional%20document%20photography&image_size=landscape_4_3',
          translations: {
            en: { name: 'Utility Model Patent Certificate', desc: '2 utility model patents, covering fingerprint recognition and smart reminder core tech.' },
            ja: { name: '実用新案特許証明書', desc: '実用新案特許2件、指紋認識とスマートリマインダーのコア技術を包含。' },
          },
        },
        {
          name: '软件著作权证书',
          desc: '贝安星App软件著作权，保障配套软件知识产权。',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Official%20software%20copyright%20certificate%20document%20for%20a%20kids%20drinking%20water%20app%2C%20professional%20document%20photography&image_size=landscape_4_3',
          translations: {
            en: { name: 'Software Copyright Certificate', desc: 'Bei\'anxing App software copyright, protecting companion software IP.' },
            ja: { name: 'ソフトウェア著作権証明書', desc: '贝安星Appのソフトウェア著作権、付随ソフトウェアの知的財産権を保護。' },
          },
        },
      ],
    },
  ];

  await pool.execute('SET FOREIGN_KEY_CHECKS = 0');
  await pool.execute('TRUNCATE TABLE products');
  await pool.execute('TRUNCATE TABLE core_business');
  await pool.execute('SET FOREIGN_KEY_CHECKS = 1');

  for (let i = 0; i < coreBusiness.length; i++) {
    const biz = coreBusiness[i];
    const [result] = await pool.execute(
      'INSERT INTO core_business (title, subtitle, image, translations, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?)',
      [biz.title, biz.subtitle, biz.image, JSON.stringify(biz.translations || {}), i, 1]
    );
    const bizId = result.insertId;
    for (let j = 0; j < biz.products.length; j++) {
      const prod = biz.products[j];
      await pool.execute(
        'INSERT INTO products (core_business_id, name, image, `desc`, translations, sort_order) VALUES (?, ?, ?, ?, ?, ?)',
        [bizId, prod.name, prod.image || '', prod.desc || '', JSON.stringify(prod.translations || {}), i * 10 + j]
      );
    }
  }
  console.log(`已初始化 ${coreBusiness.length} 个核心业务及 ${coreBusiness.reduce((s, b) => s + b.products.length, 0)} 个产品（含中/英/日三语）`);

  // 首页横幅：覆盖 key='home' 的旧数据，写入翻译
  await pool.execute('DELETE FROM banners WHERE `key` = ?', ['home']);
  await pool.execute(
    'INSERT INTO banners (`key`, title, subtitle, image, cta_text, cta_link, translations, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [
      'home',
      '贝安星\n守护孩子健康饮水',
      '专注于3-12岁儿童智能水杯领域，为家长提供安全、健康、有趣的饮水解决方案。传递关爱学生成长的品牌文化，增强情感连接。',
      'https://images.unsplash.com/photo-1516972810927-80185027ca84?q=80&w=1200&auto=format&fit=crop',
      '进一步了解',
      '/about',
      JSON.stringify({
        en: {
          title: "Bei'anxing\nGuarding Children's Healthy Hydration",
          subtitle: 'Focusing on smart water bottles for children aged 3-12, providing parents with safe, healthy, and fun hydration solutions. Conveying brand culture of caring for student growth and strengthening emotional connections.',
          cta_text: 'Learn More',
        },
        ja: {
          title: '贝安星\n子どもの健康な飲水を守る',
          subtitle: '3-12歳児童向けスマート水杯に注力し、保護者に安全・健康・楽しい飲水ソリューションを提供。学生の成長を気遣うブランド文化を伝え、感情的つながりを強化。',
          cta_text: '詳しく見る',
        },
      }),
      0,
      1,
    ]
  );
  console.log('已更新首页横幅（含中/英/日三语）');

  // 页面横幅：产品、服务支持、品牌理念、关于我们、新闻中心
  const pageBanners = [
    {
      key: 'products',
      title: '产品',
      subtitle: '探索贝安星全系列产品，为孩子的健康饮水保驾护航。',
      image: 'https://images.unsplash.com/photo-1516972810927-80185027ca84?q=80&w=2000&auto=format&fit=crop',
      translations: {
        en: { title: 'Products', subtitle: 'Explore the full range of BAYANSUN products, safeguarding your child\'s healthy hydration.' },
        ja: { title: '製品', subtitle: 'ベイアンシンの全製品ラインナップを探索し、お子様の健康的な水分補給を守ります。' },
      },
    },
    {
      key: 'support',
      title: '服务支持',
      subtitle: '全天候、全方位的专业服务，为您和孩子的健康饮水保驾护航。',
      image: 'https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?q=80&w=2000&auto=format&fit=crop',
      translations: {
        en: { title: 'Service & Support', subtitle: 'Comprehensive professional service, 24/7 safeguarding you and your child\'s healthy hydration.' },
        ja: { title: 'サービス＆サポート', subtitle: '24時間365日、総合的なプロフェッショナルサービスで、お子様の健康的な水分補給を守ります。' },
      },
    },
    {
      key: 'sustainability',
      title: '品牌理念',
      subtitle: '秉承"守护孩子健康饮水"的使命，我们致力于为每个家庭提供安全、健康、有趣的智能饮水解决方案。',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=2000&auto=format&fit=crop',
      translations: {
        en: { title: 'Brand Philosophy', subtitle: 'Upholding the mission of "Guarding Children\'s Healthy Hydration," we are committed to providing every family with safe, healthy, and fun smart hydration solutions.' },
        ja: { title: 'ブランド理念', subtitle: '「子どもの健康的な水分補給を守る」という使命に基づき、すべての家庭に安全・健康・楽しいスマート水分補給ソリューションを提供することに尽力しています。' },
      },
    },
    {
      key: 'about',
      title: '关于贝安星',
      subtitle: '贝安星是一家专注于儿童智能水杯领域的创新科技品牌，致力于为全球家庭提供安全、健康、有趣的饮水解决方案。',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop',
      translations: {
        en: { title: 'About BAYANSUN', subtitle: 'BAYANSUN is an innovative technology brand focused on smart water bottles for children, dedicated to providing safe, healthy, and fun hydration solutions for families worldwide.' },
        ja: { title: 'ベイアンシンについて', subtitle: 'ベイアンシンは子ども向けスマート水筒に注力する革新的なテクノロジーブランドで、世界中の家庭に安全・健康・楽しい水分補給ソリューションを提供することに尽力しています。' },
      },
    },
    {
      key: 'news',
      title: '新闻中心',
      subtitle: '关注贝安星资讯板块，一手掌握品牌最新动态，同步阅览学生健康安全行业前沿资讯。',
      image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=2000&auto=format&fit=crop',
      translations: {
        en: { title: 'News Center', subtitle: 'Follow the Bei An Xing information section to stay up-to-date on the latest brand news and simultaneously access cutting-edge information in the student health and safety industry.' },
        ja: { title: 'ニュースセンター', subtitle: 'ベイアンシンの情報セクションをフォローして、ブランドの最新動向をいち早く把握し、学生の健康安全業界の最先端情報を同時に閲覧しましょう。' },
      },
    },
  ];

  await pool.execute(`DELETE FROM banners WHERE \`key\` IN (${pageBanners.map(() => '?').join(', ')})`, pageBanners.map((b) => b.key));
  for (const banner of pageBanners) {
    await pool.execute(
      'INSERT INTO banners (`key`, title, subtitle, image, cta_text, cta_link, translations, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [banner.key, banner.title, banner.subtitle, banner.image, '', '', JSON.stringify(banner.translations || {}), 0, 1]
    );
  }
  console.log(`已初始化 ${pageBanners.length} 个页面横幅（含中/英/日三语）`);

  // 新闻：6 条品牌对齐内容，覆盖公司动态/产品资讯/展会活动三类
  const news = [
    {
      date: '2024-03-25',
      category: '展会活动',
      title: '贝安星亮相上海国际儿童用品博览会，新品指纹水杯引发关注',
      desc: '贝安星携最新指纹识别智能水杯及配套App亮相上海国际儿童用品博览会，现场展示的指纹录入、App同步、健康奖励等功能吸引众多家长和经销商驻足，进一步巩固品牌行业地位。',
      img: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1000&auto=format&fit=crop',
      translations: {
        en: {
          title: "Bei'anxing Shines at Shanghai International Children's Products Expo, New Fingerprint Bottle Draws Attention",
          desc: "Bei'anxing presented its latest fingerprint-recognized smart water bottle and companion app at the Shanghai International Children's Products Expo. The on-site demonstrations of fingerprint enrollment, app sync, and health reward features attracted many parents and distributors, further consolidating the brand's industry position.",
        },
        ja: {
          title: '贝安星が上海国際子供用品博覧会に出展、新商品の指紋水杯が注目を集める',
          desc: '贝安星は最新の指紋認識スマート水杯と付随Appを上海国際子供用品博覧会に出展。会場での指紋登録、App同期、健康報酬などのデモンストレーションが多くの保護者や代理店の注目を集め、ブランドの業界地位をさらに強固にした。',
        },
      },
    },
    {
      date: '2024-03-20',
      category: '公司动态',
      title: '贝安星完成核心专利布局，构建儿童智能水杯技术壁垒',
      desc: '贝安星已成功获得1项外观专利、2项实用新型专利及1份版权证书，构建起涵盖指纹识别、智能提醒、App同步的核心技术壁垒，为品牌全球化发展奠定坚实基础。',
      img: 'https://images.unsplash.com/photo-1516972810927-80185027ca84?q=80&w=1000&auto=format&fit=crop',
      translations: {
        en: {
          title: "Bei'anxing Completes Core Patent Layout, Building Technical Barriers for Kids' Smart Water Bottles",
          desc: "Bei'anxing has successfully obtained 1 design patent, 2 utility model patents, and 1 software copyright, building core technical barriers covering fingerprint recognition, smart reminders, and app sync — laying a solid foundation for the brand's global expansion.",
        },
        ja: {
          title: '贝安星がコア特許配置を完了、子ども用スマート水杯の技術的障壁を構築',
          desc: '贝安星は意匠特許1件、実用新案特許2件、ソフトウェア著作権1件の取得に成功し、指紋認識、スマートリマインダー、App同期を含むコア技術障壁を構築、ブランドのグローバル展開の強固な基盤を築いた。',
        },
      },
    },
    {
      date: '2024-03-08',
      category: '产品资讯',
      title: '贝安星Pro指纹智能水杯上市，搭载儿童指纹识别与App同步功能',
      desc: '全新贝安星Pro智能水杯正式上市，搭载专为儿童优化的指纹识别模组，支持10组指纹录入，配合贝安星App实时同步饮水数据，让家长随时随地掌握孩子饮水情况。',
      img: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1000&auto=format&fit=crop',
      translations: {
        en: {
          title: "Bei'anxing Pro Fingerprint Smart Bottle Launched, with Kids Fingerprint Recognition and App Sync",
          desc: "The new Bei'anxing Pro smart water bottle is officially launched, featuring a fingerprint recognition module optimized for children with support for 10 fingerprint enrollments. Paired with the Bei'anxing App, it syncs drinking data in real time so parents can monitor their child's hydration anywhere.",
        },
        ja: {
          title: '贝安星Pro指紋認識スマート水杯が発売、子ども指紋認識とApp同期機能を搭載',
          desc: '新型贝安星Proスマート水杯が正式に発売。子ども向けに最適化された指紋認識モジュールを搭載し、10組の指紋登録に対応。贝安星Appと連携して飲水データをリアルタイム同期し、保護者はいつでもどこでも子どもの飲水状況を把握可能。',
        },
      },
    },
    {
      date: '2024-02-20',
      category: '产品资讯',
      title: '贝安星App 3.0升级，新增AI个性化饮水建议与家长周报',
      desc: '贝安星App 3.0版本正式上线，新增基于年龄、体重、季节的AI个性化饮水建议，每周自动生成家长周报，让家长科学了解孩子的饮水习惯。',
      img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1000&auto=format&fit=crop',
      translations: {
        en: {
          title: "Bei'anxing App 3.0 Upgraded: AI Personalized Hydration Suggestions and Weekly Parent Reports",
          desc: "Bei'anxing App 3.0 is officially live, adding AI personalized hydration suggestions based on age, weight, and season. It auto-generates weekly parent reports so parents can scientifically understand their child's drinking habits.",
        },
        ja: {
          title: '贝安星App 3.0をアップグレード、AIパーソナライズ飲水提案と保護者向け週次レポートを追加',
          desc: '贝安星App 3.0が正式にリリース。年齢、体重、季節に基づくAIパーソナライズ飲水提案を追加し、毎週保護者向けレポートを自動生成、保護者は子どもの飲水習慣を科学的に把握可能。',
        },
      },
    },
    {
      date: '2024-02-15',
      category: '公司动态',
      title: '贝安星品牌战略升级，聚焦"3-12岁儿童智能水杯专家"定位',
      desc: '围绕3-12岁儿童饮水健康场景，贝安星完成品牌战略升级，明确"指纹识别+智能提醒+健康服务"三位一体产品矩阵，致力于成为学生指纹水杯品类代名词。',
      img: 'https://images.unsplash.com/photo-1551836022-d5d9e3b3c1a1?q=80&w=1000&auto=format&fit=crop',
      translations: {
        en: {
          title: "Bei'anxing Brand Strategy Upgraded, Focusing on '3-12 Years Smart Bottle Expert' Positioning",
          desc: "Centered on the 3-12 children's hydration scenario, Bei'anxing has completed a brand strategy upgrade, defining a three-in-one product matrix of 'fingerprint recognition + smart reminders + health services,' aiming to become the synonym for student fingerprint water bottles.",
        },
        ja: {
          title: '贝安星ブランド戦略をアップグレード、「3-12歳キッズスマート水杯の専門家」に注力',
          desc: '3-12歳児童の飲水健康シーンを中心に、贝安星はブランド戦略のアップグレードを完了。「指紋認識+スマートリマインダー+健康サービス」の三位一体製品マトリクスを明確化し、学生指紋水杯カテゴリーの代名詞となることを目指す。',
        },
      },
    },
    {
      date: '2024-01-10',
      category: '公司动态',
      title: '贝安星启动海外布局计划，专利先行拓展全球市场',
      desc: '通过"专利先行、区域定制、国际合作"三大策略，贝安星将优质的儿童智能水杯产品推向全球市场，目标2年内海外市场覆盖10个国家，市占率超20%。',
      img: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000&auto=format&fit=crop',
      translations: {
        en: {
          title: "Bei'anxing Launches Overseas Expansion Plan, Patents First to Enter Global Markets",
          desc: "Through three strategies — 'patents first, regional customization, international cooperation' — Bei'anxing is bringing high-quality children's smart water bottle products to global markets, targeting coverage in 10 countries within 2 years and over 20% market share.",
        },
        ja: {
          title: '贝安星が海外展開計画を起動、特許先行でグローバル市場へ',
          desc: '「特許先行、地域別カスタマイズ、国際協力」の3つの戦略を通じて、贝安星は高品質な子ども用スマート水杯製品をグローバル市場に展開。2年以内に10カ国へ拡大し、市場シェア20%以上を目指す。',
        },
      },
    },
  ];

  await pool.execute('TRUNCATE TABLE news');
  for (let i = 0; i < news.length; i++) {
    const n = news[i];
    await pool.execute(
      'INSERT INTO news (`date`, category, title, `desc`, img, translations, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [n.date, n.category, n.title, n.desc, n.img, JSON.stringify(n.translations || {}), i, 1]
    );
  }
  console.log(`已初始化 ${news.length} 条品牌对齐新闻（含中/英/日三语）`);

  // 发展历程：4 个里程碑节点（中/英/日三语）
  const milestones = [
    {
      year: '2020',
      text: '贝安星品牌正式成立，专注儿童智能水杯领域。',
      translations: {
        en: { text: 'Bei\'anxing brand officially established, focusing on the children\'s smart water bottle field.' },
        ja: { text: '贝安星ブランドが正式に設立、子ども用スマート水杯分野に注力。' },
      },
    },
    {
      year: '2021',
      text: '首款指纹识别智能水杯研发成功并上市。',
      translations: {
        en: { text: 'First fingerprint recognition smart water bottle successfully developed and launched.' },
        ja: { text: '初の指紋認識スマート水杯の開発に成功し、発売開始。' },
      },
    },
    {
      year: '2022',
      text: '获得1项外观专利、2项实用新型专利及1份版权证书。',
      translations: {
        en: { text: 'Obtained 1 design patent, 2 utility model patents, and 1 software copyright.' },
        ja: { text: '意匠特許1件、実用新案特許2件、ソフトウェア著作権1件を取得。' },
      },
    },
    {
      year: '2023',
      text: '启动海外布局计划，拓展全球市场。',
      translations: {
        en: { text: 'Launched overseas expansion plan to expand into global markets.' },
        ja: { text: '海外展開計画を起動し、グローバル市場へ本格展開。' },
      },
    },
  ];

  await pool.execute('TRUNCATE TABLE milestones');
  for (let i = 0; i < milestones.length; i++) {
    const m = milestones[i];
    await pool.execute(
      'INSERT INTO milestones (`year`, `text`, translations, sort_order) VALUES (?, ?, ?, ?)',
      [m.year, m.text, JSON.stringify(m.translations || {}), i]
    );
  }
  console.log(`已初始化 ${milestones.length} 个发展历程节点（含中/英/日三语）`);
}

async function seed() {
  await seedAdmin();
  await seedContent();
  process.exit(0);
}

seed().catch((err) => {
  console.error('初始化失败:', err.message);
  process.exit(1);
});
