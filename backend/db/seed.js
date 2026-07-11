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
  // 核心业务：8 个业务模块，每个含多语言翻译（en / ja）及关联服务
  const coreBusiness = [
    {
      title: '售电业务',
      subtitle: '帮助用户降低用电成本，完成绿色转型。已服务 1 万用户，累计交易 300 亿千瓦时。',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000&auto=format&fit=crop',
      translations: {
        en: { title: 'Electricity Sales', subtitle: 'Help users reduce electricity costs and complete green transformation. Served 10,000+ users with 30 billion kWh traded.' },
        ja: { title: '電力販売事業', subtitle: 'ユーザーの電気代削減とグリーン転型を支援。1万以上のユーザーに累計300億kWhの取引を実現。' },
      },
      products: [
        {
          name: '全流程售电代理',
          desc: '提供用电分析、交易策略制定、交易执行、结算对账等全流程服务。',
          image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000&auto=format&fit=crop',
          translations: {
            en: { name: 'Full-Process Electricity Sales Agency', desc: 'Comprehensive services including power analysis, trading strategy, execution, and settlement reconciliation.' },
            ja: { name: 'フルプロセス電力販売代理', desc: '電力使用分析、取引戦略策定、取引実行、決算照合などのフルプロセスサービス。' },
          },
        },
        {
          name: '用电成本优化方案',
          desc: '基于大数据与电力市场研判，为企业定制降本增效方案。',
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
          translations: {
            en: { name: 'Electricity Cost Optimization', desc: 'Custom cost-reduction solutions based on big data and power market analysis.' },
            ja: { name: '電気代最適化ソリューション', desc: 'ビッグデータと電力市場分析に基づくコスト削減ソリューション。' },
          },
        },
      ],
    },
    {
      title: '电力交易托管',
      subtitle: '依托电力交易辅助决策平台 + 专业交易分析师团队，提供全/半托管服务。',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
      translations: {
        en: { title: 'Power Trading Trusteeship', subtitle: 'Full/semi-trusteeship services powered by trading decision platform and professional analysts.' },
        ja: { title: '電力取運用受託', subtitle: '電力取引支援意思決定プラットフォームとプロのアナリストチームによるフル/半受託サービス。' },
      },
      products: [
        {
          name: '交易策略申报服务',
          desc: '提供电力市场数据服务、交易策略申报、新能源气象预测、资源评估等服务。',
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
          translations: {
            en: { name: 'Trading Strategy Declaration', desc: 'Power market data services, trading strategy declaration, new energy weather forecast, and resource assessment.' },
            ja: { name: '取引戦略申告サービス', desc: '電力市場データサービス、取引戦略申告、新エネ気象予測、資源評価など。' },
          },
        },
        {
          name: '新能源电站托管',
          desc: '为新能源电站、集团、售电公司提供参与电力交易的全/半托管服务。',
          image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1000&auto=format&fit=crop',
          translations: {
            en: { name: 'New Energy Plant Trusteeship', desc: 'Full/semi-trusteeship services for new energy plants, groups, and electricity sales companies.' },
            ja: { name: '新エネ発電所受託運用', desc: '新エネ発電所、グループ、電力販売会社向けのフル/半受託サービス。' },
          },
        },
      ],
    },
    {
      title: '绿电绿证交易',
      subtitle: '年成交 1000 万张绿证，年服务 400 余家用户，助力企业节能减排。',
      image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1000&auto=format&fit=crop',
      translations: {
        en: { title: 'Green Electricity & Certificates', subtitle: '10 million green certificates traded annually, serving 400+ users, helping enterprises save energy and reduce emissions.' },
        ja: { title: 'グリーン電力・グリーン証書取引', subtitle: '年間1000万枚のグリーン証書取引、400社以上のユーザーを支援。' },
      },
      products: [
        {
          name: '绿电采购方案',
          desc: '采用“证电合一”方式，让用户获得权威可信的绿色电力消费凭证。',
          image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1000&auto=format&fit=crop',
          translations: {
            en: { name: 'Green Electricity Procurement', desc: 'Using "certificate-electricity integration" to provide authoritative green power consumption credentials.' },
            ja: { name: 'グリーン電力調達プラン', desc: '「証電一体」の方式で、権威あるグリーン電力消費証明を提供。' },
          },
        },
        {
          name: '绿证核定与抵扣',
          desc: '帮助企业完成可再生能源消纳责任权重、能耗双控及碳排放抵扣。',
          image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1000&auto=format&fit=crop',
          translations: {
            en: { name: 'Green Certificate Verification & Offset', desc: 'Help enterprises fulfill renewable energy consumption responsibilities and carbon emission offsets.' },
            ja: { name: 'グリーン証書の査定と控除', desc: '再エネ消納責任、エネルギー消費統制、炭素排出量控除を支援。' },
          },
        },
      ],
    },
    {
      title: '零碳工厂',
      subtitle: '通过碳减排与碳抵消等措施实现 CO₂ 净零碳排放，享受政策补贴与税收优惠。',
      image: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?q=80&w=1000&auto=format&fit=crop',
      translations: {
        en: { title: 'Zero-Carbon Factories', subtitle: 'Achieve net-zero CO₂ emissions through carbon reduction and offset measures, with policy subsidies and tax incentives.' },
        ja: { title: 'ゼロカーボン工場', subtitle: '炭素削減・オフセット措置でCO₂ネットゼロを実現。政策補助と税優遇を享受。' },
      },
      products: [
        {
          name: '产品碳足迹核算',
          desc: '基于 ISO 14067 及 PAS 2050 / CBAM 的产品碳足迹核算及核查服务。',
          image: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?q=80&w=1000&auto=format&fit=crop',
          translations: {
            en: { name: 'Product Carbon Footprint Accounting', desc: 'Carbon footprint accounting and verification based on ISO 14067 and PAS 2050 / CBAM.' },
            ja: { name: '製品カーボンフットプリント算定', desc: 'ISO 14067及びPAS 2050/CBAMに基づく製品カーボンフットプリント算定・査定サービス。' },
          },
        },
        {
          name: '碳排放核算与 CBAM 申报',
          desc: '基于 ISO 14064 及 GHG Protocol 的碳排放核算，协助完成欧盟 CBAM 申报。',
          image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1000&auto=format&fit=crop',
          translations: {
            en: { name: 'Carbon Accounting & CBAM Filing', desc: 'Carbon emission accounting based on ISO 14064 and GHG Protocol, assisting with EU CBAM filing.' },
            ja: { name: '炭素排出算定とCBAM申告', desc: 'ISO 14064及びGHGプロトコルに基づく炭素排出算定、EU CBAM申告を支援。' },
          },
        },
      ],
    },
    {
      title: '虚拟电厂',
      subtitle: '聚合分布式电源、储能、可调负荷，作为“正/负电厂”参与电网调峰填谷。',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop',
      translations: {
        en: { title: 'Virtual Power Plants', subtitle: 'Aggregate distributed power, storage, and adjustable loads to participate in grid peak shaving and valley filling.' },
        ja: { title: '仮想発電所（VPP）', subtitle: '分散型電源、蓄電、調整可能負荷を集約し、ピークカット・バレーフィリングに参入。' },
      },
      products: [
        {
          name: '分布式资源聚合服务',
          desc: '通过信息技术和软件系统，实现多种分布式资源的聚合和协同优化。',
          image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop',
          translations: {
            en: { name: 'Distributed Resource Aggregation', desc: 'Aggregate and optimize distributed resources through IT and software systems.' },
            ja: { name: '分散型資源集約サービス', desc: '情報技術とソフトウェアシステムを通じて、分散型資源の集約と協調最適化を実現。' },
          },
        },
        {
          name: '调峰填谷收益方案',
          desc: '提升规模化调节能力，优化用能配置，加入虚拟电厂获得收益。',
          image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000&auto=format&fit=crop',
          translations: {
            en: { name: 'Peak Shaving Revenue Plan', desc: 'Improve large-scale regulation capability, optimize energy allocation, and gain revenue through VPP.' },
            ja: { name: 'ピークカット・バレーフィリング収益プラン', desc: '規模化された調整能力を向上させ、エネルギー配置を最適化し、VPPで収益を獲得。' },
          },
        },
      ],
    },
    {
      title: '电力运维托管',
      subtitle: 'AI 驱动，主动守护，覆盖 220kV 及以下输变配电等电力工程领域。',
      image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=1000&auto=format&fit=crop',
      translations: {
        en: { title: 'Power O&M Management', subtitle: 'AI-driven proactive O&M, covering transmission, substation, and distribution systems up to 220kV.' },
        ja: { title: '電力運用保守受託', subtitle: 'AI主導の予防的運用保守、220kV以下の送変配電分野をカバー。' },
      },
      products: [
        {
          name: '智能运维服务',
          desc: '构建集中化、标准化、智能化的运维服务体系，超越传统“被动维修”。',
          image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=1000&auto=format&fit=crop',
          translations: {
            en: { name: 'Intelligent O&M Services', desc: 'Build centralized, standardized, and intelligent O&M systems beyond traditional passive maintenance.' },
            ja: { name: 'スマート運用保守サービス', desc: '集中化・標準化・スマート化された運用保守体系を構築。' },
          },
        },
        {
          name: '一站式电力托管运维',
          desc: '包括供电流程协调、电力施工建设、光储充一体化、智能微网建设及运营。',
          image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1000&auto=format&fit=crop',
          translations: {
            en: { name: 'One-Stop Power Trusteeship', desc: 'Including power supply coordination, construction, PV-storage-charging integration, and smart microgrid operation.' },
            ja: { name: 'ワンストップ電力受託運用保守', desc: '電力供給調整、施工建設、光蓄充一体化、スマートマイクログリッド運営など。' },
          },
        },
      ],
    },
    {
      title: '新能源投资运营',
      subtitle: '专注清洁能源项目全生命周期投资、开发、建设、运营管理。',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1000&auto=format&fit=crop',
      translations: {
        en: { title: 'New Energy Investment', subtitle: 'Focus on full lifecycle investment, development, construction, and operation of clean energy projects.' },
        ja: { title: '新エネルギー投資運営', subtitle: 'クリーンエネルギープロジェクトのライフサイクル投資、開発、建設、運営管理に注力。' },
      },
      products: [
        {
          name: '山西大宁 100MW 光伏项目',
          desc: '年发电量 2 亿千瓦时，已实现并网发电，属于能源转型与生态治理示范项目。',
          image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1000&auto=format&fit=crop',
          translations: {
            en: { name: 'Shanxi Daning 100MW PV Project', desc: 'Annual generation of 200 million kWh, grid-connected, a model project for energy transition and ecological governance.' },
            ja: { name: '山西大寧100MW太陽光発電プロジェクト', desc: '年間発電量2億kWh、系統連系済み、エネルギー転型と生態治理のモデルプロジェクト。' },
          },
        },
        {
          name: '浙江台州临海经开区储能项目',
          desc: '2.5MW / 10.2MWh 液冷储能项目，全年充电量 6622 MWh，可参与虚拟电厂调度。',
          image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1000&auto=format&fit=crop',
          translations: {
            en: { name: 'Taizhou Linhai Energy Storage Project', desc: '2.5MW / 10.2MWh liquid-cooled storage, 6622 MWh annual charging, participating in VPP dispatch.' },
            ja: { name: '浙江台州臨海経開区蓄電プロジェクト', desc: '2.5MW/10.2MWh液冷蓄電、年間充電量6622MWh、VPP調度に参入可能。' },
          },
        },
      ],
    },
    {
      title: 'ESG 可持续发展',
      subtitle: '践行 ESG 理念，构建可持续发展管理体系，回馈客户和社会。',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1000&auto=format&fit=crop',
      translations: {
        en: { title: 'ESG & Sustainability', subtitle: 'Practice ESG principles, build a sustainable development management system, and give back to customers and society.' },
        ja: { title: 'ESGと持続可能な発展', subtitle: 'ESG理念を実践し、持続可能な発展管理体制を構築、顧客と社会に貢献。' },
      },
      products: [
        {
          name: 'ESG 合规服务',
          desc: '一站式 ESG 合规服务，帮助企业建立可持续发展管理体系。',
          image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1000&auto=format&fit=crop',
          translations: {
            en: { name: 'ESG Compliance Services', desc: 'One-stop ESG compliance services to help enterprises establish sustainable development management systems.' },
            ja: { name: 'ESGコンプライアンスサービス', desc: 'ワンストップのESGコンプライアンスサービスで、持続可能な発展管理体制の構築を支援。' },
          },
        },
        {
          name: '企业社会责任报告',
          desc: '协助企业编制 ESG 报告，响应联合国可持续发展目标。',
          image: 'https://images.unsplash.com/photo-1551836022-d5d9e3b3c1a1?q=80&w=1000&auto=format&fit=crop',
          translations: {
            en: { name: 'CSR / ESG Reporting', desc: 'Assist enterprises in preparing ESG reports and responding to UN Sustainable Development Goals.' },
            ja: { name: 'CSR/ESGレポート作成', desc: '企業のESGレポート作成を支援し、国連持続可能な開発目標に応える。' },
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
  console.log(`已初始化 ${coreBusiness.length} 个核心业务及 ${coreBusiness.reduce((s, b) => s + b.products.length, 0)} 个服务（含中/英/日三语）`);

  // 首页横幅：覆盖 key='home' 的旧数据，写入翻译
  await pool.execute('DELETE FROM banners WHERE `key` = ?', ['home']);
  await pool.execute(
    'INSERT INTO banners (`key`, title, subtitle, image, cta_text, cta_link, translations, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [
      'home',
      '中能未来 全国一级零碳综合能源服务商',
      '践行绿色低碳发展，助力社会绿色转型。以"AI+能源"为生态，打造售电、绿电绿证、零碳工厂、电力运维托管、新能源投资运营等一站式零碳综合能源服务。',
      'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1200&auto=format&fit=crop',
      '进一步了解',
      '/about',
      JSON.stringify({
        en: {
          title: 'ZNFUT National First-Level Zero-Carbon Integrated Energy Service Provider',
          subtitle: 'Practice green and low-carbon development, promote social green transformation. With "AI + Energy" as the ecosystem, we provide one-stop zero-carbon integrated energy services including electricity sales, green power & certificates, zero-carbon factories, power O&M, and new energy investment.',
          cta_text: 'Learn More',
        },
        ja: {
          title: '中能未来 全国一級ゼロカーボン総合エネルギーサービス企業',
          subtitle: 'グリーン・ローカーボン発展を実践し、社会のグリーン転型を推進。「AI+エネルギー」をエコシステムとし、電力販売、グリーン電力・証書、ゼロカーボン工場、電力運用保守、新エネ投資運営などのワンストップサービスを提供。',
          cta_text: '詳しく見る',
        },
      }),
      0,
      1,
    ]
  );
  console.log('已更新首页横幅（含中/英/日三语）');

  // 页面横幅：产品与解决方案、服务、关于我们、新闻中心、研发技术、联系我们、商城
  const pageBanners = [
    {
      key: 'products',
      title: '服务',
      subtitle: '探索中能未来全系列零碳综合能源服务，为企业降本增效、绿色转型保驾护航。',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=2000&auto=format&fit=crop',
      translations: {
        en: { title: 'Services', subtitle: 'Explore ZNFUT\'s full range of zero-carbon integrated energy services to reduce costs and enable green transformation.' },
        ja: { title: 'サービス', subtitle: '中能未来のゼロカーボン総合エネルギーサービスを探索し、企業のコスト削減とグリーン転型を支援。' },
      },
    },
    {
      key: 'service',
      title: '服务',
      subtitle: '全天候、全方位的专业服务，为您企业的绿色转型发展保驾护航。',
      image: 'https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?q=80&w=2000&auto=format&fit=crop',
      translations: {
        en: { title: 'Service', subtitle: 'Comprehensive professional service, 24/7 safeguarding your enterprise\'s green transformation and development.' },
        ja: { title: 'サービス', subtitle: '24時間365日、総合的なプロフェッショナルサービスで、企業のグリーン転型と発展を守ります。' },
      },
    },
    {
      key: 'rd',
      title: '研发技术',
      subtitle: 'AI 驱动的分布式能源聚合与调度平台，赋能零碳未来。',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop',
      translations: {
        en: { title: 'R&D Technology', subtitle: 'AI-driven distributed energy aggregation and dispatch platform, empowering a zero-carbon future.' },
        ja: { title: '研究開発', subtitle: 'AI駆動の分散型エネルギー集約・運用プラットフォームで、ゼロカーボン未来を実現。' },
      },
    },
    {
      key: 'contact',
      title: '联系我们',
      subtitle: '期待与您携手，共建零碳未来。',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop',
      translations: {
        en: { title: 'Contact Us', subtitle: 'We look forward to partnering with you to build a zero-carbon future.' },
        ja: { title: 'お問い合わせ', subtitle: '皆様と携手し、ゼロカーボン未来を共に築くことを楽しみにしています。' },
      },
    },
    {
      key: 'mall',
      title: '商城',
      subtitle: '便捷、透明、省心的能源零售套餐服务。',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2000&auto=format&fit=crop',
      translations: {
        en: { title: 'Mall', subtitle: 'Convenient, transparent, and worry-free energy retail package services.' },
        ja: { title: 'ショップ', subtitle: '便利で透明性があり、安心のエネルギー小売プランサービス。' },
      },
    },
    {
      key: 'about',
      title: '关于中能未来',
      subtitle: '中能未来是全国一级零碳综合能源服务商，服务国家"碳达峰、碳中和"双碳战略。',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop',
      translations: {
        en: { title: 'About ZNFUT', subtitle: 'ZNFUT is a national first-level zero-carbon integrated energy service provider, serving China\'s carbon peaking and carbon neutrality strategy.' },
        ja: { title: '中能未来について', subtitle: '中能未来は全国一級ゼロカーボン総合エネルギーサービス企業であり、国家の「炭素ピークアウト・カーボンニュートラル」戦略に奉仕します。' },
      },
    },
    {
      key: 'news',
      title: '新闻中心',
      subtitle: '关注中能未来资讯板块，一手掌握品牌最新动态，同步阅览零碳能源行业前沿资讯。',
      image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=2000&auto=format&fit=crop',
      translations: {
        en: { title: 'News Center', subtitle: 'Follow ZNFUT news to stay up-to-date on the latest brand updates and cutting-edge zero-carbon energy industry information.' },
        ja: { title: 'ニュースセンター', subtitle: '中能未来の情報セクションをフォローし、ブランドの最新動向とゼロカーボンエネルギー業界の最先端情報を把握。' },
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

  // 清理已废弃的横幅 key
  await pool.execute('DELETE FROM banners WHERE `key` = ?', ['sustainability']);

  // 新闻：6 条品牌对齐内容，覆盖公司动态/行业资讯/项目案例三类
  const news = [
    {
      date: '2025-06-20',
      category: '公司动态',
      title: '中能未来年成交绿证突破千万张，助力400余家企业绿色转型',
      desc: '中能未来绿电绿证交易平台年成交绿证突破1000万张，累计服务400余家用户，帮助企业完成可再生能源消纳责任权重指标、抵扣碳排放，提升产品国际竞争力。',
      img: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1000&auto=format&fit=crop',
      translations: {
        en: {
          title: 'ZNFUT Annual Green Certificate Trading Exceeds 10 Million, Helping 400+ Enterprises Transform',
          desc: 'ZNFUT\'s green electricity and certificate trading platform has traded over 10 million green certificates annually, serving 400+ users and helping enterprises fulfill renewable energy consumption responsibilities, offset carbon emissions, and enhance international competitiveness.',
        },
        ja: {
          title: '中能未来、年間グリーン証書取引が1000万枚を突破、400社以上のグリーン転型を支援',
          desc: '中能未来のグリーン電力・証書取引プラットフォームは年間1000万枚を突破し、400社以上のユーザーを支援。再エネ消納責任の達成、炭素排出量の控除、国際競争力の向上を支援。',
        },
      },
    },
    {
      date: '2025-05-15',
      category: '公司动态',
      title: '中能未来电力交易团队累计交易电量突破2300亿千瓦时',
      desc: '中能未来电力交易团队已帮助1万用户累计交易300亿千瓦时电量，为企业节省电费3亿元；帮助100家电厂累计交易2000亿千瓦时，增值创收10亿元。',
      img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
      translations: {
        en: {
          title: 'ZNFUT Power Trading Team Cumulative Trading Volume Exceeds 230 Billion kWh',
          desc: 'ZNFUT\'s power trading team has helped 10,000 users trade 30 billion kWh, saving 300 million yuan in electricity costs; and helped 100 power plants trade 200 billion kWh, creating 1 billion yuan in value.',
        },
        ja: {
          title: '中能未来電力取引チーム、累計取引電力量が2300億kWhを突破',
          desc: '中能未来電力取引チームは1万以上のユーザーに累計300億kWhの取引を支援し、3億元の電気代削減を実現。100の発電所に累計2000億kWhの取引を支援し、10億元の付加価値を創出。',
        },
      },
    },
    {
      date: '2025-04-08',
      category: '项目案例',
      title: '山西大宁100MW光伏项目实现并网发电',
      desc: '位于临汾市大宁县的100MW光伏项目年发电量2亿千瓦时，已实现并网发电，成为能源转型与生态治理示范项目。',
      img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1000&auto=format&fit=crop',
      translations: {
        en: {
          title: 'Shanxi Daning 100MW PV Project Achieves Grid Connection',
          desc: 'The 100MW PV project located in Daning County, Linfen City, generates 200 million kWh annually and has achieved grid connection, becoming a model project for energy transition and ecological governance.',
        },
        ja: {
          title: '山西大寧100MW太陽光発電プロジェクトが系統連系を達成',
          desc: '臨汾市大寧県にある100MW太陽光発電プロジェクトは年間発電量2億kWhで、系統連系を達成し、エネルギー転型と生態治理のモデルプロジェクトとなった。',
        },
      },
    },
    {
      date: '2025-03-22',
      category: '国家相关政策',
      title: '全国统一电力市场建设加速，售电业务迎来新机遇',
      desc: '随着全国统一电力市场建设推进，电力生产组织方式由计划全面转向市场，中能未来将持续以智慧清洁能源降低客户用电成本，助力客户降本增效。',
      img: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000&auto=format&fit=crop',
      translations: {
        en: {
          title: 'National Unified Power Market Accelerates, Electricity Sales Business Welcomes New Opportunities',
          desc: 'As the national unified power market advances, power production organization shifts from planning to market. ZNFUT will continue to reduce customer electricity costs with smart clean energy.',
        },
        ja: {
          title: '全国统一電力市場の構築が加速、電力販売事業に新たな機会',
          desc: '全国统一電力市場の構築が進む中、電力生産の組織方式は計画から市場へ移行。中能未来はスマートクリーンエネルギーで顧客の電気代削減を継続支援。',
        },
      },
    },
    {
      date: '2025-02-18',
      category: '公司动态',
      title: '中能未来启动零碳工厂服务，助力企业碳中和',
      desc: '中能未来推出零碳工厂一站式解决方案，涵盖ESG合规、碳足迹核算、碳排放核查及CBAM申报等服务，帮助企业实现CO₂净零排放。',
      img: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?q=80&w=1000&auto=format&fit=crop',
      translations: {
        en: {
          title: 'ZNFUT Launches Zero-Carbon Factory Services to Help Enterprises Achieve Carbon Neutrality',
          desc: 'ZNFUT introduces one-stop zero-carbon factory solutions, covering ESG compliance, carbon footprint accounting, carbon emission verification, and CBAM filing to help enterprises achieve net-zero CO₂ emissions.',
        },
        ja: {
          title: '中能未来、ゼロカーボン工場サービスを開始し企業のカーボンニュートラル支援',
          desc: '中能未来はゼロカーボン工場のワンストップソリューションを提供。ESGコンプライアンス、カーボンフットプリント算定、炭素排出査定、CBAM申告などで企業のCO₂ネットゼロを支援。',
        },
      },
    },
    {
      date: '2025-01-10',
      category: '项目案例',
      title: '浙江台州临海经开区液冷储能项目投入运营',
      desc: '2.5MW/10.2MWh液冷储能项目全年充电量6622MWh、放电量5811MWh，依托峰谷价差盈利，同时可参与虚拟电厂调度，成为工商业储能标杆示范项目。',
      img: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1000&auto=format&fit=crop',
      translations: {
        en: {
          title: 'Taizhou Linhai Economic Zone Liquid-Cooled Energy Storage Project Put into Operation',
          desc: 'The 2.5MW/10.2MWh liquid-cooled energy storage project has 6622 MWh annual charging and 5811 MWh discharging, profiting from peak-valley price differences and participating in VPP dispatch.',
        },
        ja: {
          title: '浙江台州臨海経開区液冷蓄電プロジェクトが運営開始',
          desc: '2.5MW/10.2MWh液冷蓄電プロジェクトは年間充電量6622MWh、放電量5811MWhで、ピーク・オフピーク価格差で収益を上げ、VPP調度に参入可能。',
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

  // 发展历程：6 个里程碑节点（中/英/日三语）
  const milestones = [
    {
      year: '成立初期',
      text: '洞察电力交易与零碳能源市场痛点，确立品牌定位为“中能未来”，专注一站式零碳综合能源服务。',
      translations: {
        en: { text: 'Identified pain points in power trading and zero-carbon energy markets, established ZNFUT as a one-stop zero-carbon integrated energy service provider.' },
        ja: { text: '電力取引とゼロカーボンエネルギー市場の課題を把握し、「中能未来」としてワンストップのゼロカーボン総合エネルギーサービスを提供することを定位。' },
      },
    },
    {
      year: '业务拓展',
      text: '创新打造售电业务、绿电绿证供应、零碳工厂、ESG服务、电力运维托管、新能源投资运营等六大业务板块。',
      translations: {
        en: { text: 'Innovatively built six major business segments: electricity sales, green power & certificates, zero-carbon factories, ESG services, power O&M trusteeship, and new energy investment.' },
        ja: { text: '電力販売、グリーン電力・証書供給、ゼロカーボン工場、ESGサービス、電力運用保守受託、新エネ投資運営の6大事業分野を構築。' },
      },
    },
    {
      year: '规模领先',
      text: '服务用户突破1万家，累计交易电量超300亿千瓦时，为企业节省电费3亿元；服务电厂100家，增值创收10亿元。',
      translations: {
        en: { text: 'Served over 10,000 users, traded over 30 billion kWh, saved 300 million yuan for enterprises; served 100 power plants and created 1 billion yuan in value.' },
        ja: { text: 'サービスユーザーが1万家を突破、累計取引電力量300億kWh超、企業の電気代削減3億元。100の発電所を支援し、10億元の付加価値を創出。' },
      },
    },
    {
      year: '全国布局',
      text: '立足华东，设立上海总部、杭州总部及西北、江苏分公司，面向全国布局零碳综合能源服务网络。',
      translations: {
        en: { text: 'Established Shanghai headquarters, Hangzhou headquarters, and Northwest & Jiangsu branches, building a nationwide zero-carbon integrated energy service network.' },
        ja: { text: '華東を拠点に、上海本部、杭州本部、西北・江蘇支社を設立し、全国展開のゼロカーボン総合エネルギーサービスネットワークを構築。' },
      },
    },
    {
      year: '技术创新',
      text: '构建集中化、标准化、智能化的电力运维服务体系，打造“AI+能源”驱动的电力交易辅助决策平台。',
      translations: {
        en: { text: 'Built centralized, standardized, and intelligent power O&M service systems, and developed an "AI + Energy" driven power trading decision support platform.' },
        ja: { text: '集中化・標準化・スマート化された電力運用保守サービス体系を構築し、「AI+エネルギー」駆動の電力取引支援意思決定プラットフォームを打造。' },
      },
    },
    {
      year: '零碳未来',
      text: '持续服务国家“双碳”战略，携手清洁能源，共赢零碳未来，让绿色成为客户高质量发展的底色。',
      translations: {
        en: { text: 'Continue serving China\'s dual-carbon strategy, join hands for clean energy, win a zero-carbon future together, and make green the foundation of high-quality customer development.' },
        ja: { text: '国家の「双炭素」戦略に継続奉仕し、クリーンエネルギーと携手してゼロカーボン未来を共に勝ち取り、グリーンを顧客の質の高い発展の基盤とする。' },
      },
    },
  ];

  // 商城内容：标题、副标题、按钮文字/链接
  const mallContents = [
    {
      title: '中能未来零碳综合能源服务',
      subtitle: '面向上海地区电力用户，提供市场化零售套餐比价、签约与用电管理服务。帮助企业选择更优电价方案，降低用电成本。',
      button_text: '前往套餐平台',
      button_link: 'http://222.66.89.228:8080/',
      translations: {
        en: {
          title: 'ZNFUT Zero-Carbon Integrated Energy Services',
          subtitle: 'For Shanghai electricity users, providing market-oriented retail package comparison, contract signing, and power usage management services.',
          button_text: 'Go to Package Platform',
        },
        ja: {
          title: '中能未来ゼロカーボン総合エネルギーサービス',
          subtitle: '上海地域の電力ユーザー向けに、市場化された小売プランの比較、契約、電力使用管理サービスを提供。',
          button_text: 'プラン平台へ',
        },
      },
    },
  ];

  await pool.execute('TRUNCATE TABLE mall');
  for (let i = 0; i < mallContents.length; i++) {
    const item = mallContents[i];
    await pool.execute(
      'INSERT INTO mall (title, subtitle, button_text, button_link, translations, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [item.title, item.subtitle, item.button_text, item.button_link, JSON.stringify(item.translations || {}), i, 1]
    );
  }
  console.log(`已初始化 ${mallContents.length} 条商城内容（含中/英/日三语）`);

  await pool.execute('TRUNCATE TABLE milestones');
  for (let i = 0; i < milestones.length; i++) {
    const m = milestones[i];
    await pool.execute(
      'INSERT INTO milestones (`year`, `text`, translations, sort_order) VALUES (?, ?, ?, ?)',
      [m.year, m.text, JSON.stringify(m.translations || {}), i]
    );
  }
  console.log(`已初始化 ${milestones.length} 个发展历程节点（含中/英/日三语）`);

  // 关于我们模块：四个指标、企业简介、企业愿景、价值观、使命
  const aboutSections = [
    { section_key: 'stats', item_key: 'population', title: '服务企业用户', value: '1万+', sort_order: 0 },
    { section_key: 'stats', item_key: 'parentConcern', title: '累计交易电量', value: '300亿千瓦时', sort_order: 1 },
    { section_key: 'stats', item_key: 'momAnxiety', title: '为企业节省电费', value: '3亿元', sort_order: 2 },
    { section_key: 'stats', item_key: 'patents', title: '专业工程师团队', value: '20人', sort_order: 3 },
    {
      section_key: 'story',
      title: '企业简介',
      content: '中能未来电力有限公司是全国一级零碳综合能源服务商，服务国家“碳达峰、碳中和”双碳战略。公司以“AI+能源”为生态，创新打造售电业务、绿电绿证供应、零碳工厂、ESG可持续发展服务、电力运维托管、新能源投资运营等一站式零碳综合能源服务。\n\n公司深耕电力交易与零碳综合能源服务，持续加强行业技术创新，突破行业技术壁垒，以智慧清洁能源降低客户用电成本、助力客户降本增效，实现绿色低碳可持续发展。拥有专业、全生命周期服务上万家客户的底蕴，在行业中知名度、市场份额处于领先地位。\n\n公司立足华东，面向全国布局，承诺“你用电，我用心”，主动服务客户全面绿色转型发展，让绿色成为客户高质量发展的底色，助力美丽中国建设。',
      sort_order: 0,
    },
    {
      section_key: 'vision',
      title: '企业愿景',
      content: '携手清洁能源，共赢零碳未来。',
      sort_order: 0,
    },
    {
      section_key: 'values',
      title: '价值观',
      content: '客户至上、创新驱动、绿色共赢、诚信担当。',
      sort_order: 0,
    },
    {
      section_key: 'mission',
      title: '使命',
      content: '以 AI 与能源科技为引擎，为企业提供一站式零碳综合能源服务，助力社会绿色低碳转型。',
      sort_order: 0,
    },
  ];

  await pool.execute('TRUNCATE TABLE about_sections');
  for (let i = 0; i < aboutSections.length; i++) {
    const s = aboutSections[i];
    await pool.execute(
      'INSERT INTO about_sections (section_key, item_key, title, content, value, translations, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [s.section_key, s.item_key || '', s.title || '', s.content || '', s.value || '', JSON.stringify(s.translations || {}), s.sort_order, 1]
    );
  }
  console.log(`已初始化 ${aboutSections.length} 条关于我们模块数据`);

  // 研发技术模块
  const rdSections = [
    {
      slug: 'vpp-platform',
      title: '中能虚拟电厂云平台',
      subtitle: 'AI 驱动的分布式能源聚合与调度平台',
      content: '中能虚拟电厂云平台是公司自主研发的数字化能源管理系统，依托物联网、大数据与人工智能算法，实现分布式光伏、储能、充电桩、可调负荷等资源的实时接入与协同优化。\n\n平台支持电力现货交易、需求响应、辅助服务等多场景应用，帮助用户挖掘能源资产价值，提升电网互动能力，实现源网荷储一体化智慧运营。\n\n通过可视化监控、智能预警与策略推荐，中能虚拟电厂云平台让复杂的能源管理变得简单、高效、可预测，是企业迈向零碳未来的核心数字化底座。',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop',
      translations: {
        en: {
          title: 'ZNFUT Virtual Power Plant Cloud Platform',
          subtitle: 'AI-driven distributed energy aggregation and dispatch platform',
          content: 'The ZNFUT Virtual Power Plant Cloud Platform is a self-developed digital energy management system. Relying on IoT, big data, and AI algorithms, it enables real-time access and collaborative optimization of distributed PV, energy storage, charging piles, and adjustable loads.\n\nThe platform supports multi-scenario applications such as spot power trading, demand response, and ancillary services, helping users unlock the value of energy assets, enhance grid interaction capabilities, and achieve integrated source-network-load-storage smart operation.\n\nThrough visual monitoring, intelligent early warning, and strategy recommendations, the platform makes complex energy management simple, efficient, and predictable.',
        },
        ja: {
          title: '中能未来仮想発電所クラウドプラットフォーム',
          subtitle: 'AI駆動の分散型エネルギー集約・調度プラットフォーム',
          content: '中能未来仮想発電所クラウドプラットフォームは、自社開発のデジタルエネルギー管理システムです。IoT、ビッグデータ、AIアルゴリズムを活用し、分散型太陽光、蓄電、充電設備、調整可能負荷などのリソースをリアルタイムに接続・協調最適化します。\n\n現物電力取引、デマンドレスポンス、補助サービスなどの多様なシナリオに対応し、ユーザーのエネルギー資産価値の向上、電網連携能力の強化、源網荷貯一体化のスマート運用を支援します。',
        },
      },
      sort_order: 0,
    },
    {
      slug: 'ai-energy-brain',
      title: 'AI 能源大脑',
      subtitle: '负荷预测、价格研判与智能交易策略引擎',
      content: 'AI 能源大脑是中能未来基于深度学习与能源领域知识构建的智能决策引擎，通过对历史负荷、气象、市场电价、生产计划等多维数据的融合分析，实现高精度负荷预测与价格研判。\n\n系统可为售电代理、电力交易、虚拟电厂调度提供智能化策略建议，帮助交易团队捕捉市场机会、控制价格风险，提升决策效率与收益水平。\n\n持续迭代优化的算法模型，让 AI 能源大脑成为企业用能成本优化与能源资产增值的“智慧中枢”。',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop',
      translations: {
        en: {
          title: 'AI Energy Brain',
          subtitle: 'Load forecasting, price analysis, and intelligent trading strategy engine',
          content: 'The AI Energy Brain is an intelligent decision-making engine built by ZNFUT based on deep learning and energy domain knowledge. Through the fusion analysis of historical load, weather, market electricity prices, production plans, and other multi-dimensional data, it achieves high-precision load forecasting and price analysis.\n\nThe system provides intelligent strategy recommendations for electricity sales agency, power trading, and virtual power plant dispatch, helping trading teams capture market opportunities, control price risks, and improve decision-making efficiency and revenue.',
        },
        ja: {
          title: 'AI エネルギーブレイン',
          subtitle: '負荷予測、価格分析、インテリジェント取引戦略エンジン',
          content: 'AI エネルギーブレインは、深層学習とエネルギー領域の知識に基づいて構築されたインテリジェント意思決定エンジンです。過去の負荷、気象、市場電気価格、生産計画などの多次元データを融合分析し、高精度の負荷予測と価格分析を実現します。',
        },
      },
      sort_order: 1,
    },
    {
      slug: 'trading-platform',
      title: '电力交易辅助决策平台',
      subtitle: '覆盖现货、中长期与辅助服务的全周期交易支持',
      content: '电力交易辅助决策平台覆盖年度、月度、月内、现货及辅助服务等多周期交易场景，为中能未来交易团队与电力用户提供全流程数字化支持。\n\n平台集成市场数据、机组/负荷信息、交易规则与风险模型，实现报价策略模拟、持仓分析、盈亏测算与结算对账，提升交易决策的科学性与执行效率。\n\n依托 AI 能源大脑的预测能力，平台可自动生成交易建议并跟踪执行效果，已成为中能未来年交易电量超 300 亿千瓦时的核心工具。',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop',
      translations: {
        en: {
          title: 'Power Trading Decision Support Platform',
          subtitle: 'Full-cycle trading support covering spot, medium/long-term, and ancillary services',
          content: 'The Power Trading Decision Support Platform covers multi-cycle trading scenarios including annual, monthly, intra-month, spot, and ancillary services, providing full-process digital support for ZNFUT trading teams and electricity users.\n\nThe platform integrates market data, unit/load information, trading rules, and risk models to enable quotation strategy simulation, position analysis, profit/loss calculation, and settlement reconciliation, improving the scientific nature and execution efficiency of trading decisions.',
        },
        ja: {
          title: '電力取引意思決定支援プラットフォーム',
          subtitle: '現物、中長期、補助サービスをカバーするフルサイクル取引支援',
          content: '電力取引意思決定支援プラットフォームは、年次、月次、月内、現物、補助サービスなどの多サイクル取引シナリオをカバーし、中能未来の取引チームと電力ユーザーにフルプロセスのデジタル支援を提供します。',
        },
      },
      sort_order: 2,
    },
    {
      slug: 'zero-carbon-platform',
      title: '零碳工厂数字化平台',
      subtitle: '碳核算、碳足迹与 ESG 合规一站式管理',
      content: '零碳工厂数字化平台面向企业碳中和与 ESG 合规需求，提供碳排放核算、产品碳足迹追踪、CBAM 申报辅助及减排项目管理等一站式数字化服务。\n\n平台支持对接企业能源系统、生产系统及供应链数据，自动归集碳排放数据并生成符合 ISO 14064、GHG Protocol 等标准的核算报告。\n\n通过可视化看板与减排路径模拟，企业可清晰掌握碳排放现状、识别减排机会，并持续优化绿色供应链管理体系。',
      image: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?q=80&w=2000&auto=format&fit=crop',
      icon: 'Gauge',
      translations: {
        en: {
          title: 'Zero-Carbon Factory Digital Platform',
          subtitle: 'One-stop management for carbon accounting, carbon footprint, and ESG compliance',
          content: 'The Zero-Carbon Factory Digital Platform provides one-stop digital services for corporate carbon neutrality and ESG compliance needs, including carbon emission accounting, product carbon footprint tracking, CBAM filing assistance, and emission reduction project management.\n\nThe platform supports integration with enterprise energy systems, production systems, and supply chain data, automatically collecting carbon emission data and generating accounting reports that meet standards such as ISO 14064 and GHG Protocol.',
        },
        ja: {
          title: 'ゼロカーボン工場デジタルプラットフォーム',
          subtitle: '炭素排出算定、カーボンフットプリント、ESGコンプライアンスのワンストップ管理',
          content: 'ゼロカーボン工場デジタルプラットフォームは、企業のカーボンニュートラルとESGコンプライアンスのニーズに向けて、炭素排出算定、製品カーボンフットプリント追跡、CBAM申告支援、削減プロジェクト管理などのワンストップデジタルサービスを提供します。',
        },
      },
      sort_order: 3,
    },
    {
      slug: 'om-monitoring',
      title: '智慧运维监测系统',
      subtitle: '设备状态监测、故障预警与全生命周期运维',
      content: '智慧运维监测系统针对变电站、配电系统、分布式光伏、储能等能源资产，提供 7×24 小时在线监测、故障预警、智能诊断与运维调度服务。\n\n系统通过物联网终端实时采集设备运行数据，结合 AI 算法识别异常趋势，实现从“被动维修”到“主动预防”的运维模式升级。\n\n依托中能未来专业的运维团队，智慧运维监测系统已服务众多企业客户，保障供用电系统安全、稳定、经济运行。',
      image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=2000&auto=format&fit=crop',
      translations: {
        en: {
          title: 'Smart O&M Monitoring System',
          subtitle: 'Equipment condition monitoring, fault early warning, and full lifecycle O&M',
          content: 'The Smart O&M Monitoring System provides 7×24 online monitoring, fault early warning, intelligent diagnosis, and O&M dispatch services for energy assets such as substations, distribution systems, distributed PV, and energy storage.\n\nThe system collects real-time equipment operation data through IoT terminals, combines AI algorithms to identify abnormal trends, and realizes an O&M model upgrade from "passive repair" to "active prevention".',
        },
        ja: {
          title: 'スマート運用保守監視システム',
          subtitle: '設備状態監視、故障早期警告、ライフサイクル運用保守',
          content: 'スマート運用保守監視システムは、変電所、配電システム、分散型太陽光、蓄電などのエネルギー資産に対して、24時間365日のオンライン監視、故障早期警告、インテリジェント診断、運用保守調度サービスを提供します。',
        },
      },
      sort_order: 4,
    },
  ];

  await pool.execute('TRUNCATE TABLE rd_sections');
  for (let i = 0; i < rdSections.length; i++) {
    const item = rdSections[i];
    await pool.execute(
      'INSERT INTO rd_sections (slug, title, subtitle, content, image, translations, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [item.slug, item.title, item.subtitle, item.content, item.image, JSON.stringify(item.translations || {}), item.sort_order, 1]
    );
  }
  console.log(`已初始化 ${rdSections.length} 条研发技术模块数据`);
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
