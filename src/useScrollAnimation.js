import { useEffect } from 'react';

// هوك مخصص لانميشن الظهور عند التمرير
const useScrollAnimation = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // أضف كلاس visible لما العنصر يظهر
            entry.target.classList.add('visible');
            // شيل الكلاس لما يختفي العنصر
if (!entry.isIntersecting) {
  entry.target.classList.remove('visible');
}
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px' }
    );

    // راقب كل العناصر اللي عندها كلاس animate
    const elements = document.querySelectorAll('.animate');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
};

export default useScrollAnimation;