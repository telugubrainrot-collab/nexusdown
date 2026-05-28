let activePlatform = 'youtube';
let activeSubFeature = 'video'; // Default active tracker

document.addEventListener("DOMContentLoaded", () => {
    logVisitorAnalytics();
    
    const urlInput = document.getElementById('media-url');
    urlInput.addEventListener('input', () => {
        const clearBtn = document.getElementById('clear-btn');
        clearBtn.style.display = urlInput.value.length > 0 ? 'block' : 'none';
    });
});

function switchPlatform(platform) {
    activePlatform = platform;
    const ytBtn = document.getElementById('platform-yt');
    const igBtn = document.getElementById('platform-ig');
    const igTabs = document.getElementById('ig-features-tabs');
    const title = document.getElementById('downloader-title');
    const desc = document.getElementById('downloader-desc');
    const input = document.getElementById('media-url');
    
    input.value = "";
    document.getElementById('clear-btn').style.display = 'none';
    document.getElementById('error-alert').classList.add('hidden');
    document.getElementById('result-box').classList.add('hidden');

    if (platform === 'youtube') {
        ytBtn.className = "flex items-center justify-center gap-2 py-3.5 rounded-xl border font-bold transition-all bg-slate-900 border-red-500/30 text-red-500 shadow-md shadow-red-950/20 active:scale-95 cursor-pointer";
        igBtn.className = "flex items-center justify-center gap-2 py-3.5 rounded-xl border font-bold transition-all bg-slate-900 border-slate-800 text-slate-400 hover:text-pink-500 active:scale-95 cursor-pointer";
        igTabs.classList.add('hidden');
        title.innerHTML = 'Download <span class="text-red-500">YouTube</span> Media Streams';
        desc.innerText = "Paste video, short, or reel link below";
        input.placeholder = "Paste YouTube link here...";
    } else {
        igBtn.className = "flex items-center justify-center gap-2 py-3.5 rounded-xl border font-bold transition-all bg-slate-900 border-pink-500/30 text-pink-500 shadow-md shadow-pink-950/20 active:scale-95 cursor-pointer";
        ytBtn.className = "flex items-center justify-center gap-2 py-3.5 rounded-xl border font-bold transition-all bg-slate-900 border-slate-800 text-slate-400 hover:text-red-500 active:scale-95 cursor-pointer";
        igTabs.classList.remove('hidden');
        setActiveSubFeature('video');
    }
}

function setActiveSubFeature(feature) {
    activeSubFeature = feature;
    const features = ['video', 'reels', 'photo', 'dp', 'stories', 'highlights'];
    const title = document.getElementById('downloader-title');
    const desc = document.getElementById('downloader-desc');
    const input = document.getElementById('media-url');

    features.forEach(f => {
        const btn = document.getElementById(`sf-${f}`);
        if (btn) {
            btn.className = "flex flex-col items-center justify-center py-2.5 rounded-xl text-xs font-bold transition-all text-slate-400 hover:bg-slate-900 cursor-pointer";
        }
    });

    const targetBtn = document.getElementById(`sf-${feature}`);
    if (targetBtn) {
        targetBtn.className = "flex flex-col items-center justify-center py-2.5 rounded-xl text-xs font-bold transition-all bg-gradient-to-b from-pink-600 to-rose-600 text-white cursor-pointer shadow-md";
    }

    const names = {
        video: "Instagram Video",
        reels: "Instagram Reels",
        photo: "Instagram Photos & Carousels",
        dp: "Instagram Profile DP",
        stories: "Instagram Stories",
        highlights: "Instagram Highlights"
    };

    title.innerHTML = `Download <span class="text-pink-500">${names[feature]}</span>`;
    desc.innerText = `Paste valid Instagram ${feature} URL link below`;
    input.placeholder = `Paste ${names[feature]} link here...`;
    
    document.getElementById('result-box').classList.add('hidden');
}

function clearInput() {
    document.getElementById('media-url').value = "";
    document.getElementById('clear-btn').style.display = 'none';
    document.getElementById('error-alert').classList.add('hidden');
}

function processMediaLink() {
    const url = document.getElementById('media-url').value.trim();
    const alertBox = document.getElementById('error-alert');
    const alertMsg = document.getElementById('error-msg');
    
    alertBox.classList.add('hidden');
    document.getElementById('result-box').classList.add('hidden');

    if (!url) {
        alertMsg.innerText = "URL link field cannot be empty. Enter a current link.";
        alertBox.classList.remove('hidden');
        return;
    }

    const ytPattern = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/;
    const igPattern = /^(https?:\/\/)?(www\.)?(instagram\.com)\/.+$/;

    if (activePlatform === 'youtube' && !ytPattern.test(url)) {
        alertMsg.innerText = "Wrong Link! Please enter a valid current YouTube link.";
        alertBox.classList.remove('hidden');
        return;
    } else if (activePlatform === 'instagram' && !igPattern.test(url)) {
        alertMsg.innerText = "Wrong Link! Please enter a valid current Instagram link.";
        alertBox.classList.remove('hidden');
        return;
    }

    simulateExtraction(url);
}

function simulateExtraction(inputUrl) {
    const btnIcon = document.getElementById('btn-icon');
    const btnText = document.getElementById('btn-text');
    
    btnIcon.className = "fa-solid fa-spinner animate-spin text-white";
    btnText.innerText = "GENERATING HD LINKS...";

    setTimeout(() => {
        btnIcon.className = "fa-solid fa-magnifying-glass";
        btnText.innerText = "FETCH DOWNLOAD LINKS";
        
        const options = document.getElementById('resolution-options');
        options.innerHTML = "";

        // ==========================================
        // 1. YOUTUBE SYSTEM LOGIC
        // ==========================================
        if (activePlatform === 'youtube') {
            const ytQualities = [
                { resolution: "1080p Full HD Video", size: "64.2 MB", type: "MP4", color: "text-red-400 border-red-500/20 bg-red-950/10" },
                { resolution: "720p HD Quality Video", size: "32.1 MB", type: "MP4", color: "text-blue-400 border-blue-500/20 bg-blue-950/10" },
                { resolution: "Audio Track Only (320kbps)", size: "4.8 MB", type: "MP3", color: "text-emerald-400 border-emerald-500/20 bg-emerald-950/10" }
            ];

            ytQualities.forEach(q => {
                options.innerHTML += `
                    <div class="flex items-center justify-between p-3 border rounded-xl font-mono text-xs ${q.color}">
                        <div>
                            <span class="font-bold">${q.resolution}</span>
                            <span class="opacity-50 ml-1">(${q.size})</span>
                        </div>
                        <button onclick="alert('Downloading YouTube track...')" class="bg-white text-slate-950 font-bold px-3 py-1.5 rounded-lg hover:bg-slate-200 transition-all flex items-center gap-1 cursor-pointer">
                            <i class="fa-solid fa-arrow-down"></i> ${q.type}
                        </button>
                    </div>
                `;
            });

        // ==========================================
        // 2. SMART INSTAGRAM LINK AUTO-DETECTION LOGIC
        // ==========================================
        } else {
            // Determine the true resource asset type by looking closely inside the string structure
            let detectedType = activeSubFeature; 

            if (inputUrl.includes('/reel/') || inputUrl.includes('/reels/')) {
                detectedType = 'reels';
            } else if (inputUrl.includes('/p/')) {
                detectedType = 'photo';
            } else if (inputUrl.includes('/stories/')) {
                detectedType = 'stories';
            } else if (inputUrl.includes('/tv/')) {
                detectedType = 'video';
            } else {
                // If it is a generic username URL link without post segments like instagram.com/username
                const pathSegments = new URL(inputUrl).pathname.split('/').filter(Boolean);
                if (pathSegments.length === 1) {
                    detectedType = 'dp';
                }
            }

            // Sync the sub-feature UI highlights panel to match the auto-detected result
            if (detectedType !== activeSubFeature) {
                setActiveSubFeature(detectedType);
            }

            // Render output blocks specific to the actual data asset detected
            if (detectedType === 'dp') {
                options.innerHTML = `
                    <div class="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-xl p-4 text-center space-y-4">
                        <div class="flex flex-col items-center justify-center py-2">
                            <div class="w-20 h-20 rounded-full bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 p-0.5 shadow-xl mb-2">
                                <div class="w-full h-full bg-slate-950 rounded-full flex items-center justify-center text-slate-600">
                                    <i class="fa-solid fa-user text-3xl"></i>
                                </div>
                            </div>
                            <h4 class="text-xs font-bold text-slate-200 font-mono">Profile Avatar Node Verified</h4>
                            <p class="text-[10px] text-slate-500">Target Profile: Full Size Resolution Found</p>
                        </div>
                        <div class="space-y-2">
                            <div class="flex items-center justify-between p-2.5 rounded-xl border border-pink-500/20 bg-pink-950/10 text-pink-400 font-mono text-xs">
                                <span><i class="fa-solid fa-expand mr-1.5 opacity-70"></i> Original Full-Size HD</span>
                                <button onclick="alert('Downloading high resolution Profile DP...')" class="bg-white text-slate-950 font-black px-3 py-1 rounded-lg text-[11px] cursor-pointer shadow"><i class="fa-solid fa-arrow-down"></i> JPG HD</button>
                            </div>
                        </div>
                    </div>
                `;

            } else if (detectedType === 'photo') {
                const imagesCount = 3; // Simulating photo carousel pack
                for (let i = 1; i <= imagesCount; i++) {
                    options.innerHTML += `
                        <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                            <div class="flex items-center gap-2 border-b border-slate-900 pb-2">
                                <i class="fa-solid fa-image text-pink-500 text-sm"></i>
                                <span class="font-bold text-xs tracking-wide text-slate-200 font-mono">Slide Image Asset #${i} of ${imagesCount}</span>
                            </div>
                            <div class="grid grid-cols-2 gap-2 font-mono text-[11px]">
                                <div class="flex items-center justify-between p-2 rounded-lg bg-emerald-950/20 border border-emerald-500/10 text-emerald-400">
                                    <span>1080p Ultra-HD</span>
                                    <button onclick="alert('Downloading Slide ${i} in 1080p...')" class="bg-emerald-500 text-slate-950 font-extrabold px-2 py-1 rounded cursor-pointer"><i class="fa-solid fa-arrow-down"></i> JPG</button>
                                </div>
                                <div class="flex items-center justify-between p-2 rounded-lg bg-blue-950/20 border border-blue-500/10 text-blue-400">
                                    <span>720p High Quality</span>
                                    <button onclick="alert('Downloading Slide ${i} in 720p...')" class="bg-blue-500 text-slate-950 font-extrabold px-2 py-1 rounded cursor-pointer"><i class="fa-solid fa-arrow-down"></i> JPG</button>
                                </div>
                            </div>
                        </div>
                    `;
                }

            } else {
                const label = detectedType.toUpperCase();
                const trackQualities = [
                    { resolution: `1080p Full HD (${label})`, size: "21.4 MB", color: "text-emerald-400 border-emerald-500/20 bg-emerald-950/10" },
                    { resolution: `720p HD Quality (${label})`, size: "11.8 MB", color: "text-blue-400 border-blue-500/20 bg-blue-950/10" }
                ];

                trackQualities.forEach(q => {
                    options.innerHTML += `
                        <div class="flex items-center justify-between p-3 border rounded-xl font-mono text-xs ${q.color}">
                            <div>
                                <span class="font-bold">${q.resolution}</span>
                                <span class="opacity-50 ml-1">(${q.size})</span>
                            </div>
                            <button onclick="alert('Downloading Instagram ${detectedType} asset...')" class="bg-white text-slate-950 font-bold px-3 py-1.5 rounded-lg hover:bg-slate-200 transition-all flex items-center gap-1 cursor-pointer">
                                <i class="fa-solid fa-arrow-down"></i> MP4
                            </button>
                        </div>
                    `;
                });
            }
        }

        document.getElementById('result-box').classList.remove('hidden');
    }, 1200);
}

function logVisitorAnalytics() {
    let stats = JSON.parse(localStorage.getItem('nexusdown_stats')) || { daily: 0, weekly: 0, monthly: 0 };
    stats.daily += 1;
    stats.weekly += 1;
    stats.monthly += 1;
    localStorage.setItem('nexusdown_stats', JSON.stringify(stats));
}
