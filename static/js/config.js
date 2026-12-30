// Google Ad Manager IDs. On localhost the site runs in preview mode: banner boxes
// are labelled placeholders and rewarded ads are simulated.
window.BFG_CONFIG = {
    networkId: '23395801516',
    // Enter each ad unit code from Inventory > Ad units. An empty entry shows no ad.
    gamUnits: {
        rewarded: 'triviawealth.com_reward',
        interstitial: 'triviawealth.com_inter',
        anchor: 'triviawealth.com_anchor', // sticks to the bottom of the screen
        bfg_top: 'triviawealth.com_d1',
        bfg_quiz_home: 'triviawealth.com_d2',
        bfg_quiz_start: 'triviawealth.com_d2',
        bfg_result: 'triviawealth.com_d3',
        bfg_content: 'triviawealth.com_d1',
    },
    gtmId: '',          // Google Tag Manager, e.g. 'GTM-XXXXXXX'
};
