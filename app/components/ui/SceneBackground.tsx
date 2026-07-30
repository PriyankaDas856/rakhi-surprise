import Image from "next/image";

type Props = {
  image: string;
};

export default function SceneBackground({ image }: Props) {
  return (
    <>
      <Image
        src={image}
        alt="Scene"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/10" />
    </>
  );
}