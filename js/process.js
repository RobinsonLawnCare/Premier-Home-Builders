document.addEventListener('DOMContentLoaded', () => {
    const calcForm = document.getElementById('calc-form');
    if (!calcForm) return;

    const sqftInput = document.getElementById('calc-sqft');
    const sqftDisplay = document.getElementById('calc-sqft-display');
    const tierLabel = document.getElementById('calc-tier-label');
    const rangeOutput = document.getElementById('calc-range-output');
    const rateNote = document.getElementById('calc-rate-note');
    const checkboxes = calcForm.querySelectorAll('input[type="checkbox"][name="feature"]');

    // Replace these placeholder per-sq.-ft. tier ranges with Dave's actual numbers when ready
    const TIER_RATES = [
        { maxSqft: 2000, label: 'Up to 2,000 sq. ft.', minRate: 210, maxRate: 260 },
        { maxSqft: 3000, label: '2,000 – 3,000 sq. ft.', minRate: 195, maxRate: 245 },
        { maxSqft: 4000, label: '3,000 – 4,000 sq. ft.', minRate: 185, maxRate: 235 },
        { maxSqft: Infinity, label: '4,000+ sq. ft.', minRate: 180, maxRate: 230 }
    ];

    function getTier(sqft) {
        return TIER_RATES.find((tier) => sqft <= tier.maxSqft) || TIER_RATES[TIER_RATES.length - 1];
    }

    function formatCurrency(num) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0
        }).format(num);
    }

    function updateEstimate() {
        const sqft = Number(sqftInput.value) || 2400;
        const tier = getTier(sqft);

        let extraPerSqftMin = 0;
        let extraPerSqftMax = 0;
        let flatAddMin = 0;
        let flatAddMax = 0;

        checkboxes.forEach((box) => {
            if (!box.checked) return;
            const perSqft = Number(box.dataset.perSqft || 0);
            const flat = Number(box.dataset.flat || 0);

            if (perSqft > 0) {
                extraPerSqftMin += perSqft;
                extraPerSqftMax += Math.round(perSqft * 1.15);
            }
            if (flat > 0) {
                flatAddMin += flat;
                flatAddMax += Math.round(flat * 1.15);
            }
        });

        const lowTotal = Math.round((sqft * (tier.minRate + extraPerSqftMin) + flatAddMin) / 5000) * 5000;
        const highTotal = Math.round((sqft * (tier.maxRate + extraPerSqftMax) + flatAddMax) / 5000) * 5000;

        sqftDisplay.textContent = `${sqft.toLocaleString('en-US')} sq. ft.`;
        tierLabel.textContent = `Tier: ${tier.label}`;
        rangeOutput.textContent = `${formatCurrency(lowTotal)} – ${formatCurrency(highTotal)}`;
        rateNote.textContent = `Base tier: $${tier.minRate}–$${tier.maxRate} / sq. ft. (before selected add-ons)`;
    }

    sqftInput.addEventListener('input', updateEstimate);
    checkboxes.forEach((box) => box.addEventListener('change', updateEstimate));

    updateEstimate();
});