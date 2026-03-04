// 等待页面加载完成
window.onload = function() {
    // 获取元素
    const playBtn = document.getElementById('playBtn');
    const music = document.getElementById('birthdayMusic');
    const nameText = document.getElementById('name');

    // 点击按钮播放/暂停音乐
    playBtn.addEventListener('click', function() {
        if (music.paused) {
            music.play();
            playBtn.textContent = '暂停播放歌🎵';
        } else {
            music.pause();
            playBtn.textContent = '继续播放歌🎵';
        }
    });

    // 可选：给女友名字加打字机效果（更有心意）
    const girlfriendName = '夏依旦、阿不拉'; // 这里替换成女友的名字
    let index = 0;
    nameText.textContent = ''; // 先清空
    const typeWriter = setInterval(() => {
        if (index < girlfriendName.length) {
            nameText.textContent += girlfriendName.charAt(index);
            index++;
        } else {
            clearInterval(typeWriter); // 结束打字机效果
        }
    }, 200); // 每个字间隔200毫秒
};