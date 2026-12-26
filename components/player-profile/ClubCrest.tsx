type ClubCrestProps = {
  shortName: string;
  image?: string;
  size?: number;
};

export const ClubCrest = ({ shortName, image, size = 20 }: ClubCrestProps) => {
  if (!image) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={image}
      alt={shortName}
      style={{ width: size, height: size }}
      className="shrink-0 rounded-sm object-contain"
    />
  );
};
