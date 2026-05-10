import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  Cpu,
  Gauge,
  Globe2,
  Layers3,
  Move3D,
  ScanEye,
  ShieldCheck,
} from 'lucide-react';
import { robots } from './data/robots';

const iconMap = [Cpu, Gauge, Move3D];

function RobotCard({ robot, index, isActive, onSelect }) {
  return (
    <article
      className={`robot-card ${isActive ? 'is-active' : ''}`}
      style={{ '--accent': robot.accent, '--image-position': robot.imagePosition ?? 'center' }}
    >
      <button className="robot-card__button" type="button" onClick={onSelect}>
        <div className="robot-card__media">
          <img src={robot.imageUrl} alt={`${robot.company} ${robot.robot}`} loading={index < 3 ? 'eager' : 'lazy'} />
          <span className="robot-card__index">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <div className="robot-card__body">
          <div className="robot-card__meta">
            <span>{robot.company}</span>
            <span>{robot.country}</span>
          </div>
          <h3>{robot.robot}</h3>
          <p className="robot-card__category">{robot.category}</p>
          <p className="robot-card__summary">{robot.summary}</p>
          <div className="stats-grid" aria-label={`${robot.robot} 关键参数`}>
            {robot.stats.map((stat, statIndex) => {
              const Icon = iconMap[statIndex] ?? Cpu;

              return (
                <div className="stat" key={stat.label}>
                  <Icon aria-hidden="true" size={16} />
                  <span>{stat.label}</span>
                  <strong>{stat.value}</strong>
                </div>
              );
            })}
          </div>
        </div>
      </button>
      <a className="card-source" href={robot.sourceUrl} target="_blank" rel="noreferrer">
        官方来源
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </article>
  );
}

function FeaturedPanel({ robot }) {
  return (
    <section className="featured" style={{ '--accent': robot.accent }} aria-label="机器人详情">
      <div className="featured__copy">
        <span className="eyebrow">当前焦点</span>
        <h2>{robot.company} · {robot.robot}</h2>
        <p>{robot.summary}</p>
        <div className="featured__facts">
          <span><Building2 size={18} aria-hidden="true" />{robot.company}</span>
          <span><Globe2 size={18} aria-hidden="true" />{robot.country}</span>
          <span><Layers3 size={18} aria-hidden="true" />{robot.category}</span>
        </div>
        <a className="source-link" href={robot.sourceUrl} target="_blank" rel="noreferrer">
          官方来源
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
      <div className="featured__visual">
        <img src={robot.imageUrl} alt={`${robot.robot} 官方展示图`} />
      </div>
    </section>
  );
}

function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeRobot = robots[activeIndex];
  const countries = useMemo(() => Array.from(new Set(robots.map((robot) => robot.country))), []);

  return (
    <main>
      <section className="hero" aria-labelledby="page-title">
        <div className="hero__background">
          <img src={robots[1].imageUrl} alt="" aria-hidden="true" />
        </div>
        <nav className="topbar" aria-label="页面导航">
          <a href="#robots" className="brand">
            <span className="brand__mark"><ScanEye size={20} aria-hidden="true" /></span>
            机器人展示
          </a>
          <div className="topbar__links">
            <a href="#robots">公司机器人</a>
            <a href="#featured">焦点详情</a>
            <a href="#sources">资料来源</a>
          </div>
        </nav>
        <div className="hero__content">
          <span className="eyebrow">Global Humanoid Robotics · 2026</span>
          <h1 id="page-title">
            <span>全球机器人公司</span>
            <span>代表产品展示</span>
          </h1>
          <p>
            精选 8 家机器人公司，每家公司对应一个代表机器人，集中查看定位、应用方向、关键参数与官方资料。
          </p>
          <div className="hero__metrics" aria-label="网站收录概览">
            <span><strong>{robots.length}</strong>家公司</span>
            <span><strong>{countries.length}</strong>个地区</span>
            <span><strong>1:1</strong>公司与机器人</span>
          </div>
        </div>
      </section>

      <section className="robot-section" id="robots" aria-labelledby="robots-title">
        <div className="section-heading">
          <span className="eyebrow">Robot Index</span>
          <h2 id="robots-title">公司与代表机器人</h2>
          <p>点击任意卡片可切换下方焦点详情。</p>
        </div>
        <div className="robot-grid">
          {robots.map((robot, index) => (
            <RobotCard
              key={`${robot.company}-${robot.robot}`}
              robot={robot}
              index={index}
              isActive={index === activeIndex}
              onSelect={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </section>

      <div id="featured">
        <FeaturedPanel robot={activeRobot} />
      </div>

      <section className="source-section" id="sources" aria-labelledby="sources-title">
        <div className="section-heading">
          <span className="eyebrow">Official Links</span>
          <h2 id="sources-title">官方资料入口</h2>
          <p>页面中的资料和图片链接来自各公司公开页面。</p>
        </div>
        <div className="source-list">
          {robots.map((robot) => (
            <a
              className="source-item"
              key={robot.sourceUrl}
              href={robot.sourceUrl}
              target="_blank"
              rel="noreferrer"
              style={{ '--accent': robot.accent }}
            >
              <span>{robot.company}</span>
              <strong>{robot.robot}</strong>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>

      <footer>
        <ShieldCheck size={18} aria-hidden="true" />
        <span>展示信息以各公司官方页面为准，适合用于产品展示、行业介绍和内部演示。</span>
      </footer>
    </main>
  );
}

export default App;
