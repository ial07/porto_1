import { StaticImageData } from 'next/image';

import AirbnbIcon from '../public/icons/airbnb.svg';
import DatabrickIcon from '../public/icons/databricks.svg';
import DropboxIcon from '../public/icons/dropbox.svg';
import PaypalIcon from '../public/icons/paypal.svg';
import PostmanIcon from '../public/icons/postman.svg';
import UpworkIcon from '../public/icons/upwork.svg';
import ZoomIcon from '../public/icons/zoom.svg';

type TrustedCompaniesImageProps = {
  src: StaticImageData;
  alt: string;
};

export const trustedCompaniesData: TrustedCompaniesImageProps[] = [
  {
    src: AirbnbIcon,
    alt: 'Airbnb',
  },
  {
    src: DatabrickIcon,
    alt: 'Databrick',
  },
  {
    src: DropboxIcon,
    alt: 'Dropbox',
  },
  {
    src: PaypalIcon,
    alt: 'Paypal',
  },
  {
    src: PostmanIcon,
    alt: 'Postman',
  },
  {
    src: UpworkIcon,
    alt: 'Upwork',
  },
  {
    src: ZoomIcon,
    alt: 'Zoomicon',
  },
];
