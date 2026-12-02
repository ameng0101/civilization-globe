import { useEffect, useRef } from 'react';
import Globe from 'globe.gl';

export default function GlobeView({ points, rings, onSelect, focus }) {
  const containerRef = useRef(null);
  const globeRef = useRef(null);
  const selectRef = useRef(onSelect);
  selectRef.current = onSelect;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const g = Globe()(el)
      .globeImageUrl(`${import.meta.env.BASE_URL}textures/earth-night.jpg`)
      .backgroundColor('rgba(0,0,0,0)')
      .showAtmosphere(true)
      .atmosphereColor('#2f5d8a')
      .atmosphereAltitude(0.16)
      .pointLat('lat')
      .pointLng('lng')
      .pointColor('color')
      .pointAltitude('alt')
      .pointRadius('radius')
      .pointLabel('label')
      .onPointClick((d) => selectRef.current && selectRef.current(d))
      .ringLat('lat')
      .ringLng('lng')
      .ringColor('color')
      .ringMaxRadius('maxR')
      .ringPropagationSpeed(1.8)
      .ringRepeatPeriod(1600);

    g.width(el.clientWidth).height(el.clientHeight);
    const narrow = el.clientWidth < 900 || el.clientHeight > el.clientWidth * 1.35;
    g.pointOfView(
      narrow ? { lat: 30, lng: 52, altitude: el.clientHeight > el.clientWidth * 1.35 ? 3.1 : 2.8 } : { lat: 28, lng: 60, altitude: 2.2 },
      0
    );

    const ctrl = g.controls();
    ctrl.autoRotate = true;
    ctrl.autoRotateSpeed = 0.28;
    ctrl.enableDamping = true;
    ctrl.dampingFactor = 0.08;
    ctrl.minDistance = 240;

    globeRef.current = g;

    let wasNarrow = narrow;
    const onResize = () => {
      g.width(el.clientWidth).height(el.clientHeight);
      const nowNarrow = el.clientWidth < 900 || el.clientHeight > el.clientWidth * 1.35;
      if (nowNarrow !== wasNarrow) {
        wasNarrow = nowNarrow;
        g.pointOfView(
          nowNarrow ? { lat: 30, lng: 50, altitude: el.clientHeight > el.clientWidth * 1.35 ? 3.1 : 2.8 } : { lat: 28, lng: 60, altitude: 2.2 },
          800
        );
      }
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      globeRef.current = null;
      el.innerHTML = '';
    };
  }, []);

  useEffect(() => {
    const g = globeRef.current;
    if (!g) return;
    g.pointsData(points || []);
    g.ringsData(rings || []);
  }, [points, rings]);

  useEffect(() => {
    const g = globeRef.current;
    if (!g || !focus) return;
    g.pointOfView({ lat: focus.lat, lng: focus.lng, altitude: 1.55 }, 900);
  }, [focus]);

  return <div className="globe-host" ref={containerRef} />;
}




