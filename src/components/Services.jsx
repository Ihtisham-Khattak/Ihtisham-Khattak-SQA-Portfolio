import { ArrowUpRight } from "lucide-react";
import Chapter, { SecTitle } from "./Chapter";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";
import { SkillIcon } from "./SkillIcon";
import { trackEvent } from "../utils/analytics";
import "./Services.css";

const Services = ({ data }) => (
  <Chapter id="services" labelledBy="services-title">
    <Reveal className="sec-head has-aside">
      <SecTitle id="services-title" lead="Services built for" tail="release confidence." />
      <p className="sec-aside">{data.intro}</p>
    </Reveal>

    <RevealGroup as="ul" className="services-grid">
      {data.items.map((service, index) => (
        <RevealItem as="li" key={service.id} className="bezel service-card">
          <div className="bezel-in service-card-in">
            <div className="service-card-top">
              <span className="icon-tile">
                <SkillIcon name={service.icon} size={20} />
              </span>
              <span className="label-caps service-no" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <p className="service-audience">{service.audience}</p>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-desc">{service.text}</p>

            <a
              className="link-accent service-cta"
              href={`/${service.slug}`}
              onClick={() => {
                trackEvent("service_page_click", { service: service.id, slug: service.slug });
              }}
            >
              {service.cta}
              <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  </Chapter>
);

export default Services;
