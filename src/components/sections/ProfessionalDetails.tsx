import { Section, Card, Button } from '../ui/Layout';
import { Icon } from '../ui/Icon';
import {
  TRANSLATED_SERVICES,
  TRANSLATED_VALUE_BENEFITS,
  TRANSLATED_APPROACH,
  TRANSLATED_PARTNERSHIPS,
  TRANSLATED_TESTIMONIALS,
} from '@/src/constants';
import { useLanguage } from '@/src/lib/LanguageContext';
import { ArrowRight, Check, MessageSquare, Quote, ExternalLink } from 'lucide-react';

interface ServicesProps {
  onOpenChatbot: () => void;
}

export function Services({ onOpenChatbot }: ServicesProps) {
  const { language, t } = useLanguage();
  const services = TRANSLATED_SERVICES[language];

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Section id="services" subtitle={t('services.subtitle')} title={t('services.title')}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {services.map((service) => (
          <Card
            key={service.id}
            hover={false}
            className="p-8 md:p-10 group relative border-slate-800/90 flex flex-col justify-between cursor-default hover:border-cyan-500/40"
          >
            <div>
              <div className="mb-7 p-4 bg-slate-800/60 border border-slate-700/70 rounded-2xl w-fit text-cyan-400 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-all duration-400">
                <Icon name={service.icon} size={28} strokeWidth={1.75} />
              </div>

              <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">
                {service.title}
              </h3>

              <p className="text-sm text-slate-400 leading-relaxed mb-8">
                {service.description}
              </p>

              <ul className="space-y-3 mb-8 pt-6 border-t border-slate-800/80">
                {service.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-3 text-xs text-slate-300">
                    <Check size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 pt-4">
              {service.hasChatbotCta && (
                <Button
                  size="md"
                  variant="cyan"
                  className="w-full"
                  onClick={onOpenChatbot}
                >
                  <MessageSquare size={14} />
                  {t('services.chatbotCta')}
                </Button>
              )}
              <Button
                size="md"
                variant="white"
                className="w-full"
                onClick={scrollToContact}
              >
                {t('services.quoteCta')}
                <ArrowRight size={14} />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export function ValueBenefits() {
  const { language, t } = useLanguage();
  const benefits = TRANSLATED_VALUE_BENEFITS[language];

  return (
    <Section id="value" dark={false} subtitle={t('value.subtitle')} title={t('value.title')}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {benefits.map((benefit) => (
          <Card
            key={benefit.id}
            className="p-8 group cursor-default border-slate-800/90 flex flex-col"
          >
            <div className="mb-6 p-3.5 bg-slate-800/60 rounded-xl border border-slate-700/70 w-fit text-cyan-400 group-hover:border-cyan-500/50 transition-colors">
              <Icon name={benefit.icon} size={24} strokeWidth={1.75} />
            </div>
            <h3 className="text-lg font-bold text-white mb-3 tracking-tight">
              {benefit.title}
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              {benefit.description}
            </p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export function Testimonials() {
  const { language, t } = useLanguage();
  const testimonials = TRANSLATED_TESTIMONIALS[language];

  return (
    <Section
      id="testimonials"
      dark={false}
      className="border-y border-slate-800/50"
      subtitle={t('testimonials.subtitle')}
      title={t('testimonials.title')}
    >
      <p className="text-base md:text-lg text-slate-400 max-w-3xl mb-12 leading-relaxed">
        {t('testimonials.description')}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {testimonials.map((item) => (
          <Card
            key={item.id}
            hover={false}
            className="p-8 md:p-10 group relative border-slate-800/90 flex flex-col justify-between cursor-default hover:border-cyan-500/40"
          >
            <div>
              <div className="mb-6 p-3 bg-slate-800/60 border border-slate-700/70 rounded-xl w-fit text-cyan-400/80">
                <Quote size={20} strokeWidth={1.75} />
              </div>

              <blockquote className="text-base md:text-lg text-slate-200 leading-relaxed mb-8">
                “{item.quote}”
              </blockquote>
            </div>

            <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-base font-bold text-white tracking-tight">
                  {item.client}
                </p>
                <p className="text-xs text-cyan-400 font-medium mt-1">
                  {item.services}
                </p>
              </div>

              <a
                href={item.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-cyan-400 transition-colors shrink-0"
              >
                {t('testimonials.viewProject')}
                <ExternalLink size={13} />
              </a>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export function Approach() {
  const { language, t } = useLanguage();
  const steps = TRANSLATED_APPROACH[language];

  return (
    <Section id="approach" dark={false} subtitle={t('approach.subtitle')} title={t('approach.title')}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((item) => (
          <Card
            key={item.step}
            className="p-8 group relative cursor-default border-slate-800/90 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">
                  {item.step}
                </span>
                <div className="p-2.5 bg-slate-800/60 rounded-lg border border-slate-700/70 text-slate-300 group-hover:text-cyan-400 transition-colors">
                  <Icon name={item.icon} size={18} />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                {item.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export function Partnerships() {
  const { language, t } = useLanguage();
  const options = TRANSLATED_PARTNERSHIPS[language];

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Section
      id="partnerships"
      dark={false}
      subtitle={t('partnerships.subtitle')}
      title={t('partnerships.title')}
    >
      <p className="text-base md:text-lg text-slate-400 max-w-3xl mb-12 leading-relaxed">
        {t('partnerships.description')}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {options.map((option) => (
          <Card
            key={option.id}
            className="p-8 md:p-10 group cursor-default border-slate-800/90 flex flex-col"
          >
            <div className="mb-6 p-3.5 bg-slate-800/60 rounded-xl border border-slate-700/70 w-fit text-cyan-400 group-hover:border-cyan-500/50 transition-colors">
              <Icon name={option.icon} size={24} strokeWidth={1.75} />
            </div>
            <h3 className="text-xl font-bold text-white mb-4 tracking-tight">
              {option.title}
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              {option.description}
            </p>
          </Card>
        ))}
      </div>

      <div>
        <Button size="lg" variant="cyan" onClick={scrollToContact}>
          {t('partnerships.cta')}
          <ArrowRight size={14} />
        </Button>
      </div>
    </Section>
  );
}