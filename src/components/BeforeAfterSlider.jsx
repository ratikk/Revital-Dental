import React from 'react';
import ReactCompareImage from 'react-compare-image';

export default function BeforeAfterSlider({ beforeImage, afterImage, beforeLabel = "Before", afterLabel = "After" }) {
  return (
    <div className="w-full aspect-w-16 aspect-h-9">
      <ReactCompareImage
        leftImage={beforeImage}
        rightImage={afterImage}
        leftImageLabel={beforeLabel}
        rightImageLabel={afterLabel}
        sliderLineWidth={2}
        sliderLineColor="#2f5fae"
        handleSize={40}
        hover
      />
    </div>
  );
}