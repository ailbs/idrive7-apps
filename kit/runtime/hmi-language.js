'use strict';

const INTERFACE = 'de.bmw.infotainment.hmi.hmicontext.HMIContext';

// A notification arriving during the initial read is newer than the getter response.
async function watchDisplayLanguage(builders, onLanguage) {
    const proxy = await builders.buildTypedProxy(INTERFACE, 'HMI_CID');
    await proxy.init();
    await proxy.waitUntilAvailable();
    let notified = false;
    await proxy.currentDisplayLanguage.subscribe((value) => {
        notified = true;
        onLanguage(value);
    });
    const value = await proxy.currentDisplayLanguage.getValue();
    if (!notified) onLanguage(value);
}

module.exports = { watchDisplayLanguage };
