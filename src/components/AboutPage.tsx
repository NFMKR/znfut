import { motion } from 'motion/react';
import { Rocket, Droplets, Award, Globe } from 'lucide-react';
import { useApiData, useApiDataStatus, useBanner } from '../hooks/useApiData';
import { useTranslation } from 'react-i18next';

const ICONS = [Rocket, Droplets, Award, Globe];

interface Milestone {
  year: string;
  text: string;
}

interface AboutSection {
  id: number;
  section_key: string;
  item_key: string;
  title: string;
  content: string;
  value: string;
  image: string;
  sort_order: number;
  is_active: number;
}

export function AboutPage() {
  const { t } = useTranslation();
  const { data: milestones, hasBackendData } = useApiDataStatus<Milestone[]>('/milestones', []);
  const aboutSections = useApiData<AboutSection[]>('/about-sections', []);

  const banner = useBanner('about', {
    id: 0,
    key: 'about',
    title: t('about.title'),
    subtitle: t('about.bannerDesc'),
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop',
    cta_text: '',
    cta_link: '',
    sort_order: 0,
    is_active: 1,
  });

  const statsItems = aboutSections
    .filter((s) => s.section_key === 'stats')
    .sort((a, b) => a.sort_order - b.sort_order);

  const storyItems = aboutSections
    .filter((s) => s.section_key === 'story')
    .sort((a, b) => a.sort_order - b.sort_order);

  const visionItems = aboutSections
    .filter((s) => s.section_key === 'vision')
    .sort((a, b) => a.sort_order - b.sort_order);

  const valuesItems = aboutSections
    .filter((s) => s.section_key === 'values')
    .sort((a, b) => a.sort_order - b.sort_order);

  const missionItems = aboutSections
    .filter((s) => s.section_key === 'mission')
    .sort((a, b) => a.sort_order - b.sort_order);

  const stats = statsItems.length
    ? statsItems.map((s) => ({ value: s.value, label: s.title }))
    : [
        { value: '1万+', label: t('about.stats.population') },
        { value: '300亿千瓦时', label: t('about.stats.parentConcern') },
        { value: '3亿元', label: t('about.stats.momAnxiety') },
        { value: '20人', label: t('about.stats.patents') },
      ];

  const storyContent = storyItems[0]?.content || t('about.storyP1') + '\n\n' + t('about.storyP2') + '\n\n' + t('about.storyP3');
  const storyParagraphs = storyContent.split(/\n{2,}/).filter(Boolean);

  return (
    <div className="pt-20 min-h-screen bg-page pb-32">
      {/* Banner */}
      <div className="relative h-[50vh] min-h-[400px] w-full overflow-hidden">
        <img
          src={banner.image || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop'}
          alt={banner.title}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute inset-0 flex flex-col justify-center max-w-[1200px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-6xl font-medium text-white tracking-tight mb-8 leading-tight">
              {banner.title}
            </h1>
            <p className="text-lg text-white/80 leading-relaxed font-light">
              {banner.subtitle}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 mt-24">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-32">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white border border-gray-100 p-8 hover:border-gray-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="text-4xl font-medium text-gray-900 mb-3">{stat.value}</div>
              <div className="text-[13px] text-gray-500 font-light tracking-wide">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Story */}
        <div id="story" className="flex flex-col lg:flex-row gap-16 mb-32 items-center scroll-mt-20">
          <div className="flex-1">
            <h2 className="text-3xl font-medium text-gray-900 mb-8 tracking-tight">
              {storyItems[0]?.title || t('about.story')}
            </h2>
            <div className="w-8 h-[1px] bg-gray-400 mb-10"></div>
            <div className="space-y-6 text-gray-500 leading-relaxed font-light text-[15px]">
              {storyParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <div className="flex-1 w-full">
            <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1000&auto=format&fit=crop"
                alt="Company HQ"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Vision / Values / Mission */}
        {(visionItems.length > 0 || valuesItems.length > 0 || missionItems.length > 0) && (
          <div className="mb-32">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {visionItems.length > 0 && (
                <div id="vision" className="scroll-mt-20">
                  {visionItems.map((item, i) => (
                    <motion.div
                      key={`vision-${item.id}`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.6 }}
                      className="bg-white border border-gray-100 p-10 hover:border-gray-200 transition-colors h-full"
                    >
                      <h3 className="text-xl font-medium text-gray-900 mb-4 tracking-tight">{item.title}</h3>
                      <p className="text-gray-500 text-[14px] leading-relaxed font-light">{item.content}</p>
                    </motion.div>
                  ))}
                </div>
              )}
              {valuesItems.length > 0 && (
                <div id="values" className="scroll-mt-20">
                  {valuesItems.map((item, i) => (
                    <motion.div
                      key={`values-${item.id}`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.6 }}
                      className="bg-white border border-gray-100 p-10 hover:border-gray-200 transition-colors h-full"
                    >
                      <h3 className="text-xl font-medium text-gray-900 mb-4 tracking-tight">{item.title}</h3>
                      <p className="text-gray-500 text-[14px] leading-relaxed font-light">{item.content}</p>
                    </motion.div>
                  ))}
                </div>
              )}
              {missionItems.length > 0 && (
                <div id="mission" className="scroll-mt-20">
                  {missionItems.map((item, i) => (
                    <motion.div
                      key={`mission-${item.id}`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.6 }}
                      className="bg-white border border-gray-100 p-10 hover:border-gray-200 transition-colors h-full"
                    >
                      <h3 className="text-xl font-medium text-gray-900 mb-4 tracking-tight">{item.title}</h3>
                      <p className="text-gray-500 text-[14px] leading-relaxed font-light">{item.content}</p>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Timeline - 后端无数据时隐藏整个模块 */}
        {hasBackendData && milestones.length > 0 && (
          <div id="timeline" className="bg-white py-24 md:py-32 -mx-6 lg:-mx-12 px-6 lg:px-12 mt-24 scroll-mt-20">
            <div className="max-w-[1200px] mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-center mb-16 md:mb-20"
              >
                <h2 className="text-4xl md:text-5xl font-medium text-gray-900 tracking-tight mb-6">
                  {t('about.timeline')}
                </h2>
                <p className="text-gray-500 text-lg font-light max-w-2xl mx-auto">
                  {t('about.timelineDesc')}
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {milestones.map((item, i) => {
                  const Icon = ICONS[i % ICONS.length];
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="group bg-white border border-gray-100 p-8 lg:p-10 hover:border-brand/20 hover:shadow-xl hover:shadow-brand/5 transition-all duration-300"
                    >
                      <div className="flex items-start gap-6">
                        <div className="shrink-0 w-14 h-14 bg-brand-hover rounded-full flex items-center justify-center group-hover:bg-brand transition-colors duration-300">
                          <Icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-3xl lg:text-4xl font-medium text-gray-900 tracking-tight mb-3">
                            {item.year}
                          </div>
                          <div className="w-8 h-[2px] bg-brand mb-5"></div>
                          <p className="text-gray-500 text-[15px] leading-relaxed font-light">
                            {item.text}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
