import React from 'react'

export default function Article({date, title, imageSrc, content}) {
    return (
      <div className="row">
        <div className="col mb-4">
          <div className="card border-0">
            <div className="card-body">
              <p className="card-text text-muted">{date}</p>
              <h4 className="card-title display-6">{title}</h4>
              <img src={imageSrc} className="card-img-top" alt={title} />
              <article className="border-bottom pb-5">
                <p className="card-text mt-3">{content}</p>
                <h6 className="card-subtitle mt-2 mb-2 text-body-secondary text-end">
                  <a href="#" className="text-decoration-none">
                    <strong>Continues...</strong>
                  </a>
                </h6>
              </article>
            </div>
          </div>
        </div>
      </div>
    );
}