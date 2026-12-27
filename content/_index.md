---
# Leave the homepage title empty to use the site title
title: ''
summary: ''
date: 2026-10-09
type: landing

design:
  spacing: '5rem'

sections:
  - block: resume-biography-3
    content:
      # Choose a user profile to display (a folder name within `content/authors/`)
      username: me
      text: ''
      # To show a "Download CV" button: put your PDF at static/uploads/resume.pdf,
      # then remove the leading "# " from the 3 lines below.
      # button:
      #   text: Download CV
      #   url: uploads/resume.pdf
      headings:
        about: ''
        education: ''
        interests: ''
    design:
      name:
        size: md # Options: xs, sm, md, lg (default), xl
      avatar:
        size: medium
        shape: circle
  - block: markdown
    id: research
    content:
      title: Working Papers & Work in Progress
      text: |-
        - **Do ESG Improvements Pay Off? Evidence on Cost of Capital, Risk, and Adjustment Frictions**  
          Yun Chia Yan, Li Chuan Chou, and Gui Ping Liang  
          *Revise and Resubmit at Advances in Accounting*
    design:
      columns: '1'
  - block: markdown
    id: research-2
    content:
      title: Conference & Workshop Presentations
      text: |-
        - **Masking the Slogan: Measuring Formulaic State Language in Corporate Reports with Language Models**  
          Gui Ping Liang  
          Poster presentation at the *Asian Political Methodology Meeting (Asian PolMeth 2027)*, Hong Kong, January 8–9, 2027.

          <a class="poster-btn" href="https://drive.google.com/file/d/1PGz29ruADP9aLoWmVmz0T1FaXDENPT0s/view?usp=drive_link" target="_blank" rel="noopener">Poster</a>
          <a class="poster-btn" href="https://drive.google.com/file/d/1cFx__tNKkZyyyIWqi2vHsuChk7y3lswi/view?usp=sharing" target="_blank" rel="noopener">PDF (Draft)</a>

        - **Distance That Divides: Interest versus Ideology in European Parliament Defection on China Economic Votes**  
          Gui Ping Liang  
          Panel presentation at the *84th Annual Midwest Political Science Association Conference (MPSA 2027)*, Chicago, April 1–4, 2027.

          <a class="poster-btn" href="https://drive.google.com/file/d/1Wu9ViOXLRM1tgAcmeoXXSLnTjtuIr3p7/view?usp=drive_link" target="_blank" rel="noopener">Poster</a>
          <a class="poster-btn" href="https://drive.google.com/file/d/1e5KA2zb9Tx-XA2gDo8HPdwjs-mp8peXF/view?usp=sharing" target="_blank" rel="noopener">PDF (Draft)</a>
    design:
      columns: '1'
  - block: markdown
    id: research-3
    content:
      title: Research Grant
      text: |-
        - **The Impact of ESG Ratings on Firms’ Cost of Capital and Risk**  
          National Science and Technology Council (NSTC) Undergraduate Student Research Project (Grant No. 112-2813-C-141-003-H), **Rated A**. Advisor: Prof. Li Chuan Chou.
    design:
      columns: '1'
  - block: resume-experience
    id: exp-research
    content:
      username: me
      title: Research & Analytical Experience
      category: research
      show_education: false
    design:
      # Hugo date format
      date_format: 'January 2006'
  - block: resume-experience
    id: exp-industry
    content:
      username: me
      title: Industry & Other Experience
      category: industry
      show_education: false
    design:
      # Hugo date format
      date_format: 'January 2006'
  - block: resume-experience
    id: education
    content:
      username: me
      show_experience: false
    design:
      # Hugo date format
      date_format: 'January 2006'
  - block: resume-awards
    id: awards
    content:
      title: Certifications and Awards
      username: me
    design:
      date_format: '2006'
---
