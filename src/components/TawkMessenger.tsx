import TawkMessengerReact from '@tawk.to/tawk-messenger-react';


const TawkMessenger = () => {
    // Replace these with your own Property ID and Widget ID from your Tawk.to dashboard
    // 1. Sign up at https://www.tawk.to/
    // 2. Go to Administration -> Property Settings -> property ID
    // 3. Go to Administration -> Chat Widget -> widget ID
    const propertyId = '6991f1000dd9f21c3c2c01b1';
    const widgetId = '1jhh1ar1k';

    return (
        <TawkMessengerReact
            propertyId={propertyId}
            widgetId={widgetId}
        />
    );
};

export default TawkMessenger;
