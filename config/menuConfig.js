export const menuItems = {
    explore: {
      heading: "Default Heading",
      items: [
        {
          id: "maindashboards",
          title: "Dashboards",
          icon: "county",
          link: "#",
          defaultOpen: true, // This menu item will start open
          submenu: [
            {
              id: "overview-home",
              title: "Home",
              link: "/?embedId=274a75cc-b748-4f73-88c6-7901f8dfb860&tab=Home"
            },
            {
              id: "Resources",
              title: "Resources",
              link: "/?embedId=274a75cc-b748-4f73-88c6-7901f8dfb860&tab=Resources"
            },
            {
              id: "FAQ",
              title: "FAQ",
              link: "/?embedId=274a75cc-b748-4f73-88c6-7901f8dfb860&tab=FAQ"
            }
          ]
        }
      ]
    }
  };

  export const imageSrc= '/images/dots.svg';
  export const pageTitle= 'Default Page Title';

  
//   export const buildUrl = (tabKey) => {
//    return `https://public.tableau.com/views/EvictionStudyDashboard/${tabKey}?:showVizHome=no&:embed=true&:tabs=no`;
// };

export const tableauConfig = {
  //baseUrl: 'https://us-west-2b.online.tableau.com/t/bayareametro/views/BayPassExternalUsage_17589041448360',
  baseUrl: 'https://jsapi.mtcanalytics.org:11000/embed/tableau/${embedId}',
  views: {
    Home: '/Home',
    Resources: '/Resources',
    FAQ: '/FAQ'
  }
};

export const buildTableauUrl = (viewKey) => {
  console.log("view key = ", viewKey);
  const { baseUrl, views } = tableauConfig;
  console.log("view by key = ", views[viewKey]);
  return `${baseUrl}${views[viewKey]}`;
};




// Sample summary data - replace with your actual data source
  export const summaryData = {
    default: {
      title: 'default Introduction to the Bay Area Regional Study Eviction Dashboard',
      description: `default The Bay Area Housing Finance Authority (BAHFA) commissioned the Bay Area Eviction Study to better understand the current eviction landscape across the region. We collected and studied data from county Superior Courts, sheriff's offices, local agencies, the California Judicial Council and legal service organizations. The findings are organized into multiple regional and local reports as well as this interactive data tool. See the full study including our methodology report on the <a href="https://mtc.ca.gov/about-mtc/authorities/bay-area-housing-finance-authority-bahfa">Bay Area Housing Finance Authority website</a>.<br><br>Instructions: Explore the tabs of this dashboard to learn about different aspects of eviction in the region. To see data for any Bay Area county, select a specific geography from the drop down on the top right of the page. See glossary & FAQ for more details.`,
      lastUpdated: '2024-01-15',
      dataSource: 'MTC Analytics Database',
      recordCount: 'N/A'
    },
    // Add summaries for specific embed IDs
    dashboard: {
      title: 'Analytics Dashboard',
      description: 'Comprehensive view of performance metrics and key indicators that drive operational excellence and strategic planning initiatives. This analytical framework integrates data from multiple sources to provide a unified perspective on organizational performance, resource allocation, and outcome measurement. The dashboard features dynamic visualizations that automatically update to reflect the most current data available, ensuring decision-makers have access to timely and accurate information. Advanced filtering capabilities allow users to drill down into specific segments, time periods, or geographic regions to conduct detailed analysis and generate targeted reports for various stakeholder groups.',
      lastUpdated: '2024-01-15',
      dataSource: 'Real-time Analytics',
      recordCount: '1,234 records'
    }
  };

  export const showClientList = true;
  export const useClientId = false;

  export const clients = [
    { name: 'MTC', id: 'mtc001' },
    { name: 'Alameda TMA', id: 'fca94158' },
    { name: 'City of Menlo Park', id: '9f968cd5' },
    { name: 'UCSF', id: '61cfd382' },
    { name: 'OpenAI', id: 'a19ee5a9' },
    { name: 'SFSU', id: '43bda7b3' },
    { name: 'Foon Lok East', id: '58d84411' },
    { name: 'Kiku Crossing', id: '7c389d6b' },
    { name: 'Piedmont Gardens', id: '98f8c5b1' },
    { name: 'Robinhood', id: '45ad62b7' },
    { name: 'SJSU', id: 'e13d6c38' },
    { name: 'SRJC', id: '8a8f58b2' },
    { name: 'Riverwood Place', id: '37a8d0b6' },
    { name: 'Donner Lofts', id: 'e354eb6b' },
    { name: 'Peninsula Station', id: '2a46a2cf' },
    { name: 'Delaware Pacific', id: 'd23aa3ab' },
    { name: 'Mosaic Gardens', id: '71024839' },
    { name: 'Runnymede Gardens', id: '38e4370c' },
    { name: 'Posolmi Place', id: '2e651f9f' },
    { name: 'San Pedro Commons', id: '0c8f10b1' },
    { name: 'Station Center', id: '2dfe3df7' },
    { name: 'City Center Plaza', id: '7acff94c' },
    { name: 'Foon Lok West', id: '9c14a872' },
    { name: 'Palo Alto Gardens', id: '47b67f8d' },
    { name: 'SFO', id: '9f579017' },
    { name: 'City of Palo Alto Go Pass Plus', id: '0742b17f' },
    { name: 'City of Palo Alto BayPass', id: '08945ffb' },
    { name: 'Urban Adventures', id: '5d505853' },
    { name: 'Kai Ming', id: '3298a09d' },
    { name: 'Rick Judd Commons', id: '8c88f7fb' },
    { name: 'Larkin Street Youth Services', id: '9a2127c5' },
    { name: 'UC Berkeley', id: 'b5c44b3c' }
  ];

