import React from "react";
import {CONTACTMEURLS} from "./ContactMeUrls.js";
import './HorizontalContactMeList.css'

function HorizontalContactMeList() {
    return (
        <div className="horizontal-contact-me-container">
            <ul className="contact-me-list">
                {CONTACTMEURLS.map(({id, label, url, icon}) => {
                    return (
                        <li key={id}>
                            <a
                                href={url}
                                target='_blank'
                                rel="noopener noreferrer"
                                aria-label={label}
                            >
                                <img src={icon} alt={label}/>
                            </a>
                        </li>
                    )
                })}
            </ul>
        </div>
    );
}

export default HorizontalContactMeList;