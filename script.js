let html = ``;
const container = document.getElementById('countries');

async function loadCountries() {
    const url = "countries.json";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Status: ${response.status}`);
        }

        const countries = await response.json();

        countries.sort((a, b) => {
            const nameA = a.translations && a.translations.ces && a.translations.ces.common ? a.translations.ces.common : a.name.common;
            const nameB = b.translations && b.translations.ces && b.translations.ces.common ? b.translations.ces.common : b.name.common;
            return nameA.localeCompare(nameB, 'cs');
        });

        countries.forEach(country => {
            const countryName = country.translations && country.translations.ces && country.translations.ces.common ? country.translations.ces.common : country.name.common;
            const capital = country.capital && country.capital.length > 0 ? country.capital[0] : 'N/A';
            const region = translateRegion(country.region);

            const populationInMillions = (country.population / 1000000).toFixed(country.population < 1000000 ? 2 : 1).replace('.', ',');
            const populationText = `${populationInMillions} mil.`;

            html += `
            <div class="country-card">
                <div class="flag-wrapper">
                    <img src="${country.flags.svg || country.flags.png}" alt="Vlajka ${countryName}">
                </div>
                <div class="country-info">
                    <h2>${countryName}</h2>
                    <p><strong>Populace:</strong> ${populationText}</p>
                    <p><strong>Region:</strong> ${region}</p>
                    <p><strong>Hlavní město:</strong> ${capital}</p>
                </div>
            </div>
            `;
        });

        container.innerHTML = html;

    } catch (error) {
        container.innerHTML = `<p class="error">Chyba při načítání dat: ${error.message}</p>`;
    }
}

function translateRegion(region) {
    const regions = {
        'Africa': 'Afrika',
        'Americas': 'Amerika',
        'Asia': 'Asie',
        'Europe': 'Evropa',
        'Oceania': 'Oceánie',
        'Antarctic': 'Antarktida'
    };
    return regions[region] || region;
}

loadCountries();