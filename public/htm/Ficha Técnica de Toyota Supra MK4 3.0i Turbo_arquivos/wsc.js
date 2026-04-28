function isLocalStorageSupported() {
    let testKey = 'test', storage = window.localStorage;
    try {
        storage.setItem(testKey, '1');
        storage.removeItem(testKey);
        return true;
    }
    catch (error) {
        return false;
    }
}
const canUseLocalStorage = isLocalStorageSupported();
class WebSessionCounter {
    constructor() {
        this.update();
    }
    get count() {
        if (canUseLocalStorage) {
            return Number(window.localStorage.getItem('user_web_session_count'));
        }else{
            return NaN;
        }
    }
    set count(val) {
        window.localStorage.setItem('user_web_session_count', val);
    }
    get lastActive() {
        const time = window.localStorage.getItem('user_web_session_last_active');

        if (time) {
            return new Date(time);
        }else{
            return new Date();
        }
    }
    set lastActive(time) {
        window.localStorage.setItem('user_web_session_last_active', time.toISOString());
    }
    get lastUtmCampaign() {
        return window.localStorage.getItem('user_web_session_utm_campaign');
    }
    set lastUtmCampaign(val) {
        window.localStorage.setItem('user_web_session_utm_campaign', val);
    }
    get currentUtmCampaign() {
        const [ path, query = '' ] = window.location.href.split('?'),
              { utm_campaign = '' } = new URLSearchParams(query);

        return utm_campaign;
    }
    update() {
        if (canUseLocalStorage) {
            let count = this.count,
                time = this.lastActive, now = new Date();
            if (!count || isNaN(count) || now.toDateString() !== time.toDateString() || (now - time)/1000/60 > 30)
			{
				this.count = 1;
				this.lastActive = now;
				this.lastUtmCampaign = this.currentUtmCampaign;
				this.submitResults();
			}
			else
			{
				// Update lastActive on each hit to track inactivity correctly
				this.lastActive = now;
			}
        }
    }
	submitResults()
	{
		var xhr = new XMLHttpRequest();
		xhr.onreadystatechange = function()
		{
			if(xhr.readyState == 4 && xhr.status == 200)
			{
			}
		}
		xhr.open("POST", "/wsc.php", true);
		xhr.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
		xhr.send('cnt=' + this.count + '&ts=' + Math.floor(new Date(this.lastActive).getTime() / 1000));
	}
}
let wsc = new WebSessionCounter();


