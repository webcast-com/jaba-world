
export interface InfoSection {
  heading: string;
  content: string;
}

export interface JabaInfo {
  title: string;
  introduction: string;
  sections: InfoSection[];
  facts: string[];
}

export interface GalleryImage {
  src: string;
  alt: string;
}