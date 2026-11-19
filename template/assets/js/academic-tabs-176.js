(() => {
  'use strict';
  function initialize(section) {
  const sectionNumber = section.dataset.referenceSection;
  const tabs = [...section.querySelectorAll('.academic-tabs [role="tab"]')];
  const viewport = section.querySelector('.academic-subjects');
  if (tabs.length !== 4 || !viewport) return;

  const stages = [
    { title: 'Early Years Subjects', subjects: [
      ['Number Play', ['Counting & patterns', 'Shapes & sorting', 'Everyday numbers']],
      ['Discovery', ['Nature & seasons', 'Sensory exploration', 'Simple experiments']],
      ['Communication', ['Phonics & sounds', 'Storytelling', 'Listening & speaking']]
    ] },
    { title: 'Primary Subjects', subjects: [
      ['Maths', ['Number fluency', 'Fractions & measures', 'Problem solving']],
      ['Science', ['Plants & animals', 'Materials & forces', 'Scientific enquiry']],
      ['English', ['Reading comprehension', 'Creative writing', 'Spelling & grammar']]
    ] },
    { title: 'GCSE Subjects', subjects: [
      ['Maths', [['GCSE Maths', 'Foundation & Higher'], 'Further Maths', 'Exam preparation']],
      ['Science', ['GCSE Biology', 'GCSE Chemistry', 'GCSE Physics']],
      ['English', ['English Language', 'English Literature', 'Essay & exam skills']]
    ] },
    { title: 'A-level Subjects', subjects: [
      ['Mathematics', ['Pure Mathematics', 'Statistics & Mechanics', 'Further Mathematics']],
      ['Sciences', ['A-level Biology', 'A-level Chemistry', 'A-level Physics']],
      ['Study Skills', ['Independent research', 'Critical thinking', 'University preparation']]
    ] }
  ];
  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const panels = stages.map((stage, index) => {
    const panel = element('div', 'academic-stage');
    panel.id = `academic-stage-${sectionNumber}-${index}`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', `academic-tab-${sectionNumber}-${index}`);
    panel.tabIndex = 0;
    panel.hidden = index !== 2;
    panel.append(element('h3', '', stage.title));
    const row = element('div', 'row g-4 academic-subject-grid');
    stage.subjects.forEach(([title, items]) => {
      const column = element('div', 'col-lg-4 bootstrap-column');
      const wrapper = element('div', 'column-content');
      const subject = element('div', 'row g-4 academic-subject');
      const iconColumn = element('div', 'col-lg-4');
      const iconWrapper = element('div', 'column-content');
      const dataColumn = element('div', 'col-lg-8');
      const dataWrapper = element('div', 'column-content');
      const badge = element('div', 'academic-subject__badge');
      badge.setAttribute('aria-hidden', 'true');
      const icon = element('i', 'fa-solid fa-book-open card-image-mask');
      badge.append(icon);
      iconWrapper.append(badge);
      iconColumn.append(iconWrapper);
      dataWrapper.append(element('h4', '', title));
      const list = element('ul');
      items.forEach(item => {
        const [label, detail] = Array.isArray(item) ? item : [item];
        const li = element('li', '', label);
        if (detail) li.append(element('small', '', detail));
        list.append(li);
      });
      dataWrapper.append(list);
      dataColumn.append(dataWrapper);
      subject.append(iconColumn, dataColumn);
      wrapper.append(subject);
      column.append(wrapper);
      row.append(column);
    });
    const link = element('a', 'site-button-outline');
    link.style.cssText = '--pill-text: #2455dc; --pill-border: #2455dc; --pill-icon-fill: #2455dc; --pill-icon-color: #fff;';
    link.append(element('span', 'site-button__text', 'View all subjects'));
    link.href = '#child-programs';
    const arrow = element('i', 'site-button__icon fa-solid fa-arrow-right');
    arrow.setAttribute('aria-hidden', 'true');
    link.append(arrow);
    const footer = element('div', 'academic-stage__footer');
    footer.append(link);
    panel.append(row, footer);
    return panel;
  });
  if (sectionNumber === '176b') {
    const inner = element('div', 'academic-subjects__inner');
    inner.append(...panels);
    viewport.replaceChildren(inner);
  } else {
    viewport.replaceChildren(...panels);
  }
  tabs.forEach((tab, index) => {
    tab.id = `academic-tab-${sectionNumber}-${index}`;
    tab.setAttribute('aria-controls', panels[index].id);
    tab.tabIndex = index === 2 ? 0 : -1;
  });

  let visibleIndex = 2;
  let selectedIndex = 2;
  let revision = 0;
  let running = [];
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const animate = (panel, frames) => {
    const animation = panel.animate(frames, {
      duration: motion.matches ? 0 : 300,
      easing: 'ease-in-out'
    });
    running.push(animation);
    return animation.finished.catch(() => {});
  };
  async function select(index) {
    if (index === selectedIndex) return;
    selectedIndex = index;
    const currentRevision = ++revision;
    running.forEach(animation => animation.cancel());
    running = [];
    tabs.forEach((tab, i) => {
      tab.classList.toggle('is-active', i === index);
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
    });
    if (visibleIndex !== index) {
      await animate(panels[visibleIndex], [
        { opacity: 1, transform: 'translateY(0)' },
        { opacity: 0, transform: 'translateY(12px)' }
      ]);
      if (revision !== currentRevision) return;
      panels[visibleIndex].hidden = true;
      panels[index].hidden = false;
      visibleIndex = index;
    }
    await animate(panels[index], [
      { opacity: 0, transform: 'translateY(12px)' },
      { opacity: 1, transform: 'translateY(0)' }
    ]);
    if (revision === currentRevision) running = [];
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index));
    tab.addEventListener('keydown', event => {
      let target;
      if (event.key === 'ArrowRight') target = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') target = (index + tabs.length - 1) % tabs.length;
      if (event.key === 'Home') target = 0;
      if (event.key === 'End') target = tabs.length - 1;
      if (target === undefined) return;
      event.preventDefault();
      tabs[target].focus();
      select(target);
    });
  });
  }
  document.querySelectorAll('#academic-path-176, #academic-path-176b').forEach(initialize);
})();
