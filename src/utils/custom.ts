export function initCustomEffect(): void {
    // 动态主题色循环
    // (function() {
    // const html = document.documentElement;

    // // 读取当前 --hue（优先计算样式，能拿到 CSS 覆盖后的值）
    // function getCurrentHue() {
    //     const raw = getComputedStyle(html).getPropertyValue('--hue').trim();
    //     const num = parseFloat(raw);
    //     return isNaN(num) ? 0 : num;
    // }

    // let hue = getCurrentHue();

    // setInterval(() => {
    //     hue = (hue + 5) % 360;
    //     html.style.setProperty('--hue', hue.toString());
    // }, 500);
    // })();
}