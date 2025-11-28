import React, { useState } from 'react';
import './ProductInfo.css';

const ProductInfo = () => {
  const features = [
    { icon: '🔗', title: '多技术协同监测', description: '融合光纤、雷达、视频技术，实现周界攀爬、穿越、破坏等入侵事件识别' },
    { icon: '⚡', title: '实时响应与报警', description: '对入侵事件快速识别、实时监测、精确定位，并自动触发报警，同步支持视频追踪' },
    { icon: '📡', title: 'φ-OTDR核心技术', description: '基于相位敏感光时域反射计技术，实时感知光纤周边声音与振动信号' },
    { icon: '🧠', title: '智能风险判断', description: '自动分析信号特征，区分不同干扰或风险类型，精准实现预警或实时告警' },
    { icon: '🚄', title: '铁路场景适配', description: '覆盖铁路沿线、隧道口、动车所、车站、道口、场站等核心周界场景' }
  ];

  const specifications = [
    { label: '核心技术方案', value: '光纤+雷达+视频+φ-OTDR' },
    { label: '入侵识别类型', value: '攀爬、穿越、周界破坏' },
    { label: '功能模块', value: '识别+监测+定位+报警+视频追踪' },
    { label: '信号监测范围', value: '光纤周边声音、振动信号' },
    { label: '定位精度', value: '支持精确定位（具体数值需结合实际部署）' },
    { label: '响应时效', value: '实时响应（毫秒级识别，秒级报警）' }
  ];

  const [showImage, setShowImage] = useState(true);
  const [imageSrc, setImageSrc] = useState('/system-cover.png');

  const handleImageError = () => {
    setShowImage(false);
  };

  return (
    <div className="product-info">
      <div className="hero-section">
        <h2>光纤声学感知系统</h2>
        <p className="hero-description">
          光纤声学感知系统基于先进的相位敏感光时域反射计(-OTDR)技术，
          为铁路行业提供了一种实时、智能的监测解决方案。
          该系统能够实时感知并分析光纤周边的声音和振动信号，自动判断出不同的干扰或风险类型，
          实现系统预警或实时告警、定位，为铁路安全运营提供强有力的技术支撑。
        </p>
        {showImage && (
          <div className="hero-image">
            <div className="image-wrapper">
              <img
                src={imageSrc}
                alt="系统硬件立体图"
                loading="lazy"
                onError={handleImageError}
              />
            </div>
            <p className="image-caption">系统（示意图）</p>
          </div>
        )}
      </div>

      <div className="features-section">
        <h3>核心特性</h3>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h4>{feature.title}</h4>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="specifications-section">
        <h3>技术规格</h3>
        <div className="specs-grid">
          {specifications.map((spec, index) => (
            <div key={index} className="spec-item">
              <span className="spec-label">{spec.label}</span>
              <span className="spec-value">{spec.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;
