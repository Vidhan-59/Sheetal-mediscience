import { Breadcrumb } from "@/components/breadcrumb"
import { Scene } from "@/components/scene"

/** Title block at the top of an inner page, with a picture on the right if there is one. */
export function PageHead({ title, path, children, picture, focus }: { title: string; path: [name: string, path: string][]; children?: React.ReactNode; picture?: React.ComponentProps<typeof Scene>["pic"]; focus?: string }) {
  return (
    <div className="relative border-b border-line bg-mist">
      <div className={`wrap rise py-[clamp(2.25rem,4.5vw,4rem)] ${picture ? "lg:flex lg:min-h-[25rem] lg:flex-col lg:justify-center" : ""}`}>
        <div className={picture ? "lg:w-[52%]" : ""}>
          <Breadcrumb list={path} className="mb-4 text-slate" />
          <h1 className="h1 max-w-[22ch]">{title}</h1>
          {children && <div className="lead mt-4">{children}</div>}
        </div>
      </div>
      {picture && <Scene pic={picture} first focus={focus} sizes="(min-width: 1024px) 42vw, 100vw" className="h-[52vw] max-h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:max-h-none lg:w-[42%]" />}
    </div>
  )
}
