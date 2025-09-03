
import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

interface Guide {
    id: string;
    name: string;
    content: React.ReactNode;
}

const cropGuides: Guide[] = [
    {
        id: 'paddy',
        name: 'Paddy',
        content: (
            <>
                <p>Detailed application instructions for paddy crops, from seedbed to plantation.</p>
                <h3 className="font-bold mt-4">Seedbed</h3>
                <ol className="list-decimal list-inside space-y-2">
                    <li><strong>Germ Treatment:</strong> Soak seeds for 24 hours in a solution of 45cc D.I. Grow Green per 15 liters of water (for up to 20kg of seed). This improves sprout energy and uniformity. Spread on seedbed.</li>
                    <li><strong>Seed Treatment:</strong> Apply Urea/NPK at 12-14 days. Spray seedlings with D.I. Grow Green at 15-17 days (2cc/liter of water). Seedlings are ready to plant in 20-25 days.</li>
                </ol>
                <h3 className="font-bold mt-4">Plantations</h3>
                <div className="overflow-x-auto">
                    <table className="w-full mt-2 border-collapse">
                        <thead>
                            <tr className="bg-gray-100 dark:bg-gray-700">
                                <th className="p-2 border dark:border-gray-600 text-left">Fertilizer</th>
                                <th className="p-2 border dark:border-gray-600 text-left">Time of Application</th>
                                <th className="p-2 border dark:border-gray-600 text-left">Dosage/Ha (Reduced)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td className="p-2 border dark:border-gray-600 font-semibold" colSpan={3}>Basic Fertilizer</td></tr>
                            <tr>
                                <td className="p-2 border dark:border-gray-600">Urea, SP-36, KCl</td>
                                <td className="p-2 border dark:border-gray-600">0-7 DAP</td>
                                <td className="p-2 border dark:border-gray-600">70kg, 105kg, 35kg</td>
                            </tr>
                            <tr><td className="p-2 border dark:border-gray-600 font-semibold" colSpan={3}>Fertilizer Continuation I</td></tr>
                            <tr>
                                <td className="p-2 border dark:border-gray-600">Urea</td>
                                <td className="p-2 border dark:border-gray-600">25-30 DAP</td>
                                <td className="p-2 border dark:border-gray-600">70kg</td>
                            </tr>
                            <tr>
                                <td className="p-2 border dark:border-gray-600"><strong>D.I. GROW Green</strong></td>
                                <td className="p-2 border dark:border-gray-600">20-40 DAP</td>
                                <td className="p-2 border dark:border-gray-600">1 Liter/Ha (45cc/15L water)</td>
                            </tr>
                             <tr><td className="p-2 border dark:border-gray-600 font-semibold" colSpan={3}>Fertilizer Continuation II</td></tr>
                            <tr>
                                <td className="p-2 border dark:border-gray-600">Urea, KCl</td>
                                <td className="p-2 border dark:border-gray-600">40-45 DAP</td>
                                <td className="p-2 border dark:border-gray-600">35kg, 35kg</td>
                            </tr>
                            <tr>
                                <td className="p-2 border dark:border-gray-600"><strong>D.I. GROW Red</strong></td>
                                <td className="p-2 border dark:border-gray-600">50-60 DAP & 70-80 DAP</td>
                                <td className="p-2 border dark:border-gray-600">1 Liter/Ha (60cc/15L water)</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                 <p className="mt-4 text-sm">*DAP: Days After Plantation. The dosage of inorganic/chemical fertilizer depends on the recommendation for each area. D.I. Grow can be mixed with pesticide if needed.</p>
            </>
        )
    },
    {
        id: 'corn_maize',
        name: 'Corn / Maize',
        content: (
             <>
                <p>Application schedule for corn/maize to ensure healthy growth and yield.</p>
                 <div className="overflow-x-auto">
                    <table className="w-full mt-2 border-collapse">
                        <thead>
                            <tr className="bg-gray-100 dark:bg-gray-700">
                                <th className="p-2 border dark:border-gray-600 text-left">Fertilizer</th>
                                <th className="p-2 border dark:border-gray-600 text-left">Time of Application</th>
                                <th className="p-2 border dark:border-gray-600 text-left">Dosage/Ha (Reduced)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="p-2 border dark:border-gray-600">Basic (Urea, SP-36, KCl)</td>
                                <td className="p-2 border dark:border-gray-600">0-7 DAP</td>
                                <td className="p-2 border dark:border-gray-600">150kg, 112kg, 25kg</td>
                            </tr>
                            <tr>
                                <td className="p-2 border dark:border-gray-600"><strong>D.I. GROW Green (1)</strong></td>
                                <td className="p-2 border dark:border-gray-600">15 DAP</td>
                                <td className="p-2 border dark:border-gray-600">1 Liter/Ha (45cc/15L water)</td>
                            </tr>
                            <tr>
                                <td className="p-2 border dark:border-gray-600">Continuation I (Urea, KCl)</td>
                                <td className="p-2 border dark:border-gray-600">25-30 DAP</td>
                                <td className="p-2 border dark:border-gray-600">56kg, 50kg</td>
                            </tr>
                            <tr>
                                <td className="p-2 border dark:border-gray-600"><strong>D.I. GROW Green (2)</strong></td>
                                <td className="p-2 border dark:border-gray-600">30 DAP</td>
                                <td className="p-2 border dark:border-gray-600">1.5 Liter/Ha (45cc/15L water)</td>
                            </tr>
                             <tr>
                                <td className="p-2 border dark:border-gray-600">Supplement II (Urea)</td>
                                <td className="p-2 border dark:border-gray-600">15-50 DAP</td>
                                <td className="p-2 border dark:border-gray-600">56kg</td>
                            </tr>
                            <tr>
                                <td className="p-2 border dark:border-gray-600"><strong>D.I. GROW Red</strong></td>
                                <td className="p-2 border dark:border-gray-600">45 DAP</td>
                                <td className="p-2 border dark:border-gray-600">1.5 Liter/Ha (60-75cc/15L water)</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-4 text-sm">*DAP: Days After Plantation. Normal dose depends on local recommendations.</p>
            </>
        )
    },
    {
        id: 'soybean',
        name: 'Soybean',
        content: (
            <>
                <p>Application schedule for soybeans.</p>
                <div className="overflow-x-auto">
                    <table className="w-full mt-2 border-collapse">
                         <thead>
                            <tr className="bg-gray-100 dark:bg-gray-700">
                                <th className="p-2 border dark:border-gray-600 text-left">Fertilizer</th>
                                <th className="p-2 border dark:border-gray-600 text-left">Time of Application</th>
                                <th className="p-2 border dark:border-gray-600 text-left">Dosage/Ha (Reduced)</th>
                            </tr>
                        </thead>
                        <tbody>
                             <tr>
                                <td className="p-2 border dark:border-gray-600">Basic (Urea, SP-36, KCl)</td>
                                <td className="p-2 border dark:border-gray-600">0-7 DAP</td>
                                <td className="p-2 border dark:border-gray-600">30kg, 45kg, 26kg</td>
                            </tr>
                            <tr>
                                <td className="p-2 border dark:border-gray-600"><strong>D.I. GROW Green (1)</strong></td>
                                <td className="p-2 border dark:border-gray-600">15 DAP</td>
                                <td className="p-2 border dark:border-gray-600">750cc/Ha (45cc/15L)</td>
                            </tr>
                            <tr>
                                <td className="p-2 border dark:border-gray-600">Continuation I (Urea, KCl)</td>
                                <td className="p-2 border dark:border-gray-600">21 DAP</td>
                                <td className="p-2 border dark:border-gray-600">15kg, 26kg</td>
                            </tr>
                             <tr>
                                <td className="p-2 border dark:border-gray-600"><strong>D.I. GROW Green (2)</strong></td>
                                <td className="p-2 border dark:border-gray-600">25 DAP</td>
                                <td className="p-2 border dark:border-gray-600">750cc/Ha (50cc/15L)</td>
                            </tr>
                             <tr>
                                <td className="p-2 border dark:border-gray-600"><strong>D.I. GROW Red (1)</strong></td>
                                <td className="p-2 border dark:border-gray-600">35 DAP</td>
                                <td className="p-2 border dark:border-gray-600">1 Liter/Ha (60cc/15L)</td>
                            </tr>
                            <tr>
                                <td className="p-2 border dark:border-gray-600">Continuation II (Urea)</td>
                                <td className="p-2 border dark:border-gray-600">42 DAP</td>
                                <td className="p-2 border dark:border-gray-600">15kg</td>
                            </tr>
                             <tr>
                                <td className="p-2 border dark:border-gray-600"><strong>D.I. GROW Red (2)</strong></td>
                                <td className="p-2 border dark:border-gray-600">45 DAP</td>
                                <td className="p-2 border dark:border-gray-600">1 Liter/Ha (60-75cc/15L)</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </>
        )
    },
     {
        id: 'leaf_vegetables',
        name: 'Leafy Vegetables',
        content: (
            <>
                <p>Use <strong>D.I. GROW Green Fertilizer only</strong> for leafy vegetables. Apply with a dosage of 45-50 cc per 15 liters of water.</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                    <li><strong>Cabbage, Petsay/Sawi:</strong> Spray at 15, 25, 35, and 45 DAP.</li>
                    <li><strong>Leaf Onion:</strong> Spray at 15, 25, and 35 DAP.</li>
                    <li><strong>Celery:</strong> Spray at 20, 30, and 40 DAP.</li>
                    <li><strong>Yank Out Spinach:</strong> Spray at 7 and 14 DAP.</li>
                    <li><strong>Land Kangkung:</strong> Spray at 8 and 16 DAP.</li>
                    <li><strong>Caisim:</strong> Spray at 10 and 20 DAP.</li>
                    <li><strong>Lettuce:</strong> Spray at 15 and 25 DAP.</li>
                </ul>
                <p className="mt-4">Supplement with manure (10 Ton/Ha) and reduced inorganic fertilizers (Urea, SP-36, KCl).</p>
            </>
        )
    },
    {
        id: 'fruit_tuber_vegetables',
        name: 'Fruit/Tuber Vegetables',
        content: (
            <>
                <p>For vegetables harvested in their final growth stage (Onion, Potato, Carrot, Melon, Peanut, etc.).</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                    <li><strong>D.I. GROW Green:</strong> Spray at 15 and 25 DAP with a dosage of 45 cc / 15L water.</li>
                    <li><strong>D.I. GROW Red:</strong> Spray at 35 and 45 DAP with a dosage of 45-50 cc / 15L water.</li>
                </ul>
                 <h3 className="font-bold mt-4">For Fruit Vegetables Harvested Continuously</h3>
                 <p>For crops like Yardlong Bean, Cucumber, Chili, Tomato, Egg Plant.</p>
                 <ul className="list-disc list-inside mt-2 space-y-1">
                    <li><strong>D.I. GROW Green:</strong> Spray at 15 and 25 DAP with a dosage of 45 cc / 15L water.</li>
                    <li><strong>D.I. GROW Red:</strong> Spray at 35 DAP, and then every 10 days with a dosage of 45-50 cc / 15L water.</li>
                </ul>
            </>
        )
    },
    {
        id: 'plantation_trees',
        name: 'Plantation Trees',
        content: (
             <>
                <p>Guidelines for various plantation trees like Palm, Cocoa, Fruit Trees, Coffee, Rubber, etc.</p>
                <h3 className="font-bold mt-4">General Guidelines (Immature Plants - IP)</h3>
                <p>Reduce basic NPK fertilizer by 30%. Apply <strong>D.I. Grow Green</strong> as a foliar spray.</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                    <li><strong>Palm Trees (&lt;3.5 yrs):</strong> Every 2-3 months at 10-12 cc/liter.</li>
                    <li><strong>Cocoa, Non-Seasonal/Seasonal Fruits:</strong> Every 2 months at 3-5 cc/liter.</li>
                    <li><strong>Coffee, Clove, Pepper:</strong> Every 2-3 months at 4-5 cc/liter.</li>
                    <li><strong>Natural Rubber:</strong> Every 1-2 months at 3-4 cc/liter.</li>
                </ul>
                 <h3 className="font-bold mt-4">General Guidelines (Mature Plants - MP)</h3>
                 <p>Reduce basic NPK fertilizer by 30%. Apply <strong>D.I. Grow Red</strong> during flowering/fruiting seasons.</p>
                 <ul className="list-disc list-inside mt-2 space-y-1">
                    <li><strong>Palm Trees (3-5 yrs):</strong> Every 2-3 months at 16 cc/liter (use Green). Above 6 years, use injection method.</li>
                    <li><strong>Cocoa, Non-Seasonal/Seasonal Fruits:</strong> Every 2-3 weeks at 4-5 cc/liter.</li>
                    <li><strong>Coffee, Clove, Pepper:</strong> Every 2-3 weeks at 4-5 cc/liter.</li>
                    <li><strong>Natural Rubber:</strong> Every 2-3 weeks at 6 cc/liter on stems (use Green).</li>
                </ul>
                <p className="mt-4 text-sm">*For very tall trees, D.I. Grow can be applied by flushing the soil or via injection. Refer to the Advanced Methods guide.</p>
             </>
        )
    }
];

const CropGuidesPage: React.FC = () => {
    const { theme } = useTheme();
    const [activeGuideId, setActiveGuideId] = useState<string>(cropGuides[0].id);

    const activeGuide = cropGuides.find(g => g.id === activeGuideId) || cropGuides[0];
    
    const themeClasses = theme === 'green'
    ? {
        active: 'bg-green-600 text-white',
        inactive: 'text-gray-700 dark:text-gray-300 hover:bg-green-100 dark:hover:bg-gray-800',
      }
    : {
        active: 'bg-red-600 text-white',
        inactive: 'text-gray-700 dark:text-gray-300 hover:bg-red-100 dark:hover:bg-gray-800',
      };

    return (
        <div className="bg-white dark:bg-gray-900 py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">Crop Application Guides</h1>
                    <p className="mt-4 text-xl text-gray-600 dark:text-gray-300">
                        Find detailed instructions for using D.I. Grow on your specific crops.
                    </p>
                </div>

                <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
                    <aside className="md:w-1/4 lg:w-1/5">
                        <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4">Select a Crop</h2>
                        <ul className="space-y-2">
                            {cropGuides.map(guide => (
                                <li key={guide.id}>
                                    <button
                                        onClick={() => setActiveGuideId(guide.id)}
                                        className={`w-full text-left px-4 py-2 rounded-lg font-semibold transition-colors duration-200 ${activeGuideId === guide.id ? themeClasses.active : themeClasses.inactive}`}
                                    >
                                        {guide.name}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </aside>
                    <main className="md:w-3/4 lg:w-4/5">
                         <div className="bg-gray-50 dark:bg-gray-800 p-6 sm:p-8 rounded-xl shadow-inner">
                            <h2 className={`text-3xl font-bold mb-4 ${theme === 'green' ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>
                                {activeGuide.name}
                            </h2>
                            <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
                                {activeGuide.content}
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default CropGuidesPage;
