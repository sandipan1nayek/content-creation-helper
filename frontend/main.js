// Import the separated tools
import YouTubeTrendTool from './tools/youtube/youtube.js';

// --- WORKSPACE & TAB MANAGER ---
const tabBar = document.getElementById('tab-bar');
const tabContent = document.getElementById('tab-content');
const activeTools = new Map(); 

function openTool(toolId, ToolClass, title) {
    if (activeTools.has(toolId)) {
        activateTab(toolId);
        return;
    }

    const tabBtn = document.createElement('button');
    tabBtn.className = 'tab-btn active';
    tabBtn.id = `tab-btn-${toolId}`;
    tabBtn.innerHTML = `<span>${title}</span> <span class="close-tab">&times;</span>`;
    
    const tabPane = document.createElement('div');
    tabPane.className = 'tool-pane active';
    tabPane.id = `pane-${toolId}`;

    // Instantiate the imported class
    const toolInstance = new ToolClass(tabPane, toolId);
    activeTools.set(toolId, { btn: tabBtn, pane: tabPane, instance: toolInstance });

    tabBar.appendChild(tabBtn);
    tabContent.appendChild(tabPane);

    tabBtn.addEventListener('click', (e) => {
        if (e.target.className === 'close-tab') closeTab(toolId);
        else activateTab(toolId);
    });

    activateTab(toolId);
}

function activateTab(toolId) {
    activeTools.forEach((ui, id) => {
        if (id === toolId) {
            ui.btn.classList.add('active');
            ui.pane.classList.add('active');
        } else {
            ui.btn.classList.remove('active');
            ui.pane.classList.remove('active');
        }
    });
}

function closeTab(toolId) {
    const ui = activeTools.get(toolId);
    if (!ui) return;
    ui.btn.remove();
    ui.pane.remove();
    activeTools.delete(toolId);
    
    const remainingIds = Array.from(activeTools.keys());
    if (remainingIds.length > 0) activateTab(remainingIds[remainingIds.length - 1]);
}

// --- TOOL LAUNCH BINDINGS ---
document.getElementById('btn-yt-trend').addEventListener('click', () => {
    openTool('yt-trend', YouTubeTrendTool, 'YouTube Trend Finder');
});