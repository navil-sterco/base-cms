<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Harrow International School</title>
    <link href="../project-assets/css/style.css" rel="stylesheet" type="text/css">
    <link href="../project-assets/css/inner.css" rel="stylesheet" type="text/css">
    <link href="../project-assets/css/inner-responsive.css" rel="stylesheet" type="text/css">
    <script src="../project-assets/js/jquery.min.js"></script>
    <!-- Include section-specific CSS -->
    @if($page->sections)
        @foreach($page->sections as $section)
            @if($section->css_styles)
                <style>
                    {!! $section->css_styles !!}
                </style>
            @endif
        @endforeach
    @endif

</head>

<body>
    <div class="top-icon"><img src="../project-assets/images/top-icon.webp" class="img-fluid" alt="icons"></div>
    <header class="inner-header">
        <div class="container-fluid">
            <div class="col-xl-10 col-sm-11  mx-auto">
                <div class="nav_menu">
                    <ul>
                        <li class="dropdown-menu1"><a href="javascript:void(0)">DISCOVER</a>
                            <div class="mega_menu">
                                <div class="grid_menu_discover ">
                                    <div class="dicover_left_menutext">
                                        <div class="discover_content1">
                                            <h3><a href="javascript:void(0)"> THE SCHOOL <img
                                                        src="../project-assets/images/icons/arrow-icon.svg" class="img-fluid logo-icon"
                                                        alt="icons"></a></h3>
                                            <p>Harrow International School Bengaluru brings the excellence of the Harrow
                                                Family of Schools to India for the first time.</p>
                                        </div>
                                        <div class="discover_content1">
                                            <h3><a href="javascript:void(0)">HARROW HERITAGE <img
                                                        src="../project-assets/images/icons/arrow-icon.svg" class="img-fluid logo-icon"
                                                        alt="icons"></a></h3>
                                            <p>Harrow International School Bengaluru is proud to bring the traditions
                                                and
                                                excellence of Harrow School in the UK to
                                                India.</p>
                                        </div>
                                        <div class="discover_content1">
                                            <h3><a href="javascript:void(0)">AFFILIATIONS & ACCREDITATIONS <img
                                                        src="../project-assets/images/icons/arrow-icon.svg" class="img-fluid logo-icon"
                                                        alt="icons"></a></h3>
                                            <img src="../project-assets/images/acer_1.webp" class="img-fluid" alt="logo"><img
                                                src="../project-assets/images/acer_2.webp" class="img-fluid" alt="logo">
                                        </div>
                                    </div>
                                    <div class="dicover_mid_menutext">
                                        <h3><a href="javascript:void(0)">HEAD MASTER'S DESK <img
                                                    src="../project-assets/images/icons/arrow-icon.svg" class="img-fluid logo-icon"
                                                    alt="icons"></a></h3>
                                        <figure><img src="../project-assets/images/head_master_pic.webp" class="img-fluid"></figure>
                                        <h4>Mr. Adam Jozef</h4>
                                        <p>The Head Master of Harrow <br> International School Bengaluru</p>

                                        <div class="menu_logo_list">
                                            <h3><a href="javascript:void(0)">THE HARROW FAMILY OF SCHOOLS <img
                                                        src="../project-assets/images/icons/arrow-icon.svg" class="img-fluid logo-icon"
                                                        alt="icons"></a></h3>
                                            <div class="grid_menu">
                                                <div class="grid_menu_list"><img src="../project-assets/images/menu-logo-1.webp"
                                                        class="img-fluid" alt="Harrow International School"></div>
                                                <div class="grid_menu_list"><img src="../project-assets/images/menu-logo-2.webp"
                                                        class="img-fluid" alt="Harrow International School"></div>
                                                <div class="grid_menu_list"><img src="../project-assets/images/menu-logo-3.webp"
                                                        class="img-fluid" alt="Harrow International School"></div>
                                                <div class="grid_menu_list"><img src="../project-assets/images/menu-logo-4.webp"
                                                        class="img-fluid" alt="Harrow International School"></div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="dicover_right_menutext">

                                        <ul>
                                            <li><a href="javascript:void(0)">VISION & MISSION</a></li>
                                            <li><a href="javascript:void(0)">OUR VALUES</a></li>
                                            <li><a href="javascript:void(0)">THE JOURNEY</a></li>
                                            <li><a href="javascript:void(0)">ADMINISTRATIVE TEAM</a></li>
                                            <li><a href="javascript:void(0)">LEADERSHIP & FACULTY</a></li>
                                            <li><a href="javascript:void(0)">ALUMNI</a></li>
                                            <li><a href="javascript:void(0)">AWARDS & HONORS</a></li>
                                            <li><a href="javascript:void(0)">PARENTS</a></li>
                                        </ul>
                                    </div>
                                </div>

                                <div class="logo-icon1"><img src="../project-assets/images/icons/logo_icons.svg" class="img-fluid"></div>



                            </div>


                        </li>
                        <li><a href="javascript:void(0)">LEARNING</a></li>
                        <li><a href="javascript:void(0)">STUDENT LIFE</a></li>
                        <li><a href="javascript:void(0)">ADMISSIONS</a></li>
                        <div class="logo"><a href="javascript:void(0)"><img src="../project-assets/images/logo.webp"
                                    class="img-fluid logo-w" alt="Harrow International School"></a></div>
                        <li><a href="javascript:void(0)">BEYOND LEARNING</a></li>
                        <li><a href="javascript:void(0)">BOARDING</a></li>
                        <li><a href="javascript:void(0)">OUR FACILITIES</a></li>
                    </ul>
                    <div class="icon-search"><img src="../project-assets/images/icons/search-icon.svg" class="img-fluid "
                            alt="Search Icon">
                    </div>
                </div>

            </div>
        </div>
    </header>
    
        <!-- Main Content -->
    <main class="container my-5">
        <!-- Page Title -->
        <div class="row mb-4">
            <div class="col-12">
                <h1 class="display-4">{{ $page->title }}</h1>
                @if($page->meta_description)
                    <p class="lead text-muted">{{ $page->meta_description }}</p>
                @endif
            </div>
        </div>

        <div class="row">
            <div class="col-12">
                {!! $renderedHtml !!}
            </div>
        </div>

    </main>

    <footer class="harrow-footer">
        <div class="container">
            <div class="col-lg-9 mx-auto">
                <div class="footer-container">
                    <div class="footer-logo-address">
                        <figure><img src="../project-assets/images/logo.webp" alt="Harrow Logo" class="footer-logo desktop-footer-logo" />
                        </figure>
                        <figure><img src="images/mobile-footer-logo.webp" alt="Harrow Logo"
                                class="footer-logo mobile-footer-logo" /></figure>
                        <div class="footer_address">
                            <p>Opposite DC office<br>
                                National Highway 648<br>
                                Doddaballapur Main Road<br>
                                Devanahalli Bengaluru,<br>
                                Karnataka 562110 India</p>
    
                            <ul class="footer-contact">
                                <li><strong><img src="../project-assets/images/icons/icon-phone.svg"><a href="tel:+918035274300"> +91
                                            80-3527
                                            4300</a></strong></li>
                                <li><strong><img src="../project-assets/images/icons/icon-phone.svg"><a href="tel:+919663011616">
                                            +91-9663011616</a></strong></li>
                                <li><strong><img src="../project-assets/images/icons/icon-email.svg"> <a
                                            href="mailto:admissions@harrowbengaluru.in">
                                            admissions@harrowbengaluru.in</a></strong>
                                </li>
                            </ul>
                        </div>
                    </div>
    
                    <div class="footer-links">
                        <ul>
                            <li><a href="#">Discover</a></li>
                            <li><a href="#">Learning</a></li>
                            <li><a href="#">Student Life</a></li>
                            <li><a href="#">Admissions</a></li>
                            <li><a href="#">Our Facilities</a></li>
                            <li><a href="#">Beyond Learning</a></li>
                            <li><a href="#">Boarding</a></li>
                            <li><a href="#">FAQs</a></li>
                        </ul>
    
                        <ul>
                            <li><a href="#">Fee Payment</a></li>
                            <li><a href="#">Login</a></li>
                            <li><a href="#">Happenings</a></li>
                            <li><a href="#">Testimonials</a></li>
                            <li><a href="#">Blog</a></li>
                            <li><a href="#">Harrow Family of Schools</a></li>
                            <li><a href="#">Careers</a></li>
                            <li><a href="#">Contact Us</a></li>
                        </ul>
                    </div>
                </div>
    
                <div class="footer-bottom">
                    <div class="footer_bottom_left"></div>
                    <div class="social-icons">
                        <a href="#"><img src="../project-assets/images/icons/facebook.svg" alt="Facebook"></a>
                        <a href="#"><img src="../project-assets/images/icons/x.svg" alt="X"></a>
                        <a href="#"><img src="../project-assets/images/icons/youtube.svg" alt="YouTube"></a>
                        <a href="#"><img src="../project-assets/images/icons/instagram.svg" alt="Instagram"></a>
                        <a href="#"><img src="../project-assets/images/icons/linkdin.svg" alt="LinkedIn"></a>
                    </div>
                    <p>Copyright © 2025 Harrow International School Bengaluru. All Rights Reserved<br>
                        An entity of Ritnand Balved Education Foundation</p>
                </div>
    </footer>
    <!-- ==== Mobile view Footer start ==== -->
    <div class="fixed-bottom mobile-footer">
    
        <div class="modal-new modal1">
            <div class="top-header">
                <span>LEARNING</span>
                <p>The very best schools understand that the possibilities for learning are endless</p>
    
            </div>
            <!--  -->
            <div class="learning-parent-box">
                <div class="learning-mobile">
                    <span>PRIMARY SCHOOL</span>
                    <p>Kindergarten to Grade 5, when students are typically aged 5 to 10.</p>
                    <figure>
                        <img src="../project-assets/images/icons/mobile-white-icon.svg" alt="" class="img-fluid">
                    </figure>
                </div>
                <div class="learning-mobile">
                    <span>MIDDLE SCHOOL</span>
                    <p>Grades 6 to 8, when students are typically aged 11 to 14.</p>
                    <figure>
                        <img src="../project-assets/images/icons/mobile-white-icon.svg" alt="" class="img-fluid">
                    </figure>
                </div>
                <div class="learning-mobile">
                    <span>SENIOR SCHOOL</span>
                    <p>Grades 9 to 12, when students are typically aged between 14 and 18.</p>
                    <figure>
                        <img src="../project-assets/images/icons/mobile-white-icon.svg" alt="" class="img-fluid">
                    </figure>
                </div>
            </div>
        </div>
    
        <div class="modal-new modal2">
            <div class="top-header">
                <span>JOIN US AT</span>
                <p>Harrow International School Bengaluru. To explore how your child can benefit from a Harrow education, we
                    invite you to connect with our Admissions Team</p>
            </div>
            <div class="modal2-parent">
                <ul>
                    <li>
                        <span><img src="../project-assets/images/icons/email.svg" alt=""></span>
                        <a href="mailto:admissions@harrowbengaluru.in">admissions@harrowbengaluru.in</a>
                    </li>
                    <li>
                        <span><img src="../project-assets/images/icons/call.svg" alt=""></span>
                        <a href="tel:+91-80-3527 4300">+91-80-3527 4300</a>
                    </li>
                </ul>
    
    
            </div>
            <ul class="mobile-quick-link">
                <li><a href="javascript:void(0);">REQUEST A VISIT<img src="../project-assets/images/icons/right-arrow-icon.svg" alt=""></a>
                </li>
                <li><a href="javascript:void(0);">APPLY TO ENROL<img src="../project-assets/images/icons/right-arrow-icon.svg" alt=""></a>
                </li>
                <li><a href="javascript:void(0);">VIRTUAL TOURS<img src="../project-assets/images/icons/right-arrow-icon.svg" alt=""></a></li>
            </ul>
        </div>
    
        <div class="modal-new modal3 d-none">
            <div class="modal-header">
                <!-- <img src="images/brand-logo-mobile-view.svg" alt=""> -->
                <p>Sector B, Pocket 8 & 9, Vasant Kunj New Delhi - 110070</p>
                <div class="logo-over_lay">
                    <!-- <img src="images/fly-bird.svg" alt=""> -->
                </div>
                <div class="contact_numbers">
                    <p>
                        <!-- <img src="images/phone-icon.svg" alt="phne icon"> -->
                        +91-11-26122723
    
                    </p>
                    <p>
                        <!-- <img src="images/moibile-icon.svg" alt="mobile-icon"> -->
                        +91-9871600061
    
                    </p>
                    <p>
                        <!-- <img src="images/mail-icon.svg" alt="mail icon"> -->
                        <a href="mailto:school@gdgoenka.com">school@gdgoenka.com</a>
    
                    </p>
                </div>
            </div>
            <div class="modal2nd_inner-sec 
                second">
                <div class="call_tab">
                    <p>Open a Harrow</p>
                    <a href="calltop:+91.9818171282">
                        <!-- <img src="images/moibile-icon.svg" alt=""> -->
                        +91-9818171282
                    </a>
                </div>
    
                <div class="call_tab">
                    <p>Open a GD Goenka Pre-School</p>
                    <a href="calltop:+91.9818171282">
                        <!-- <img src="images/moibile-icon.svg" alt=""> -->
                        +91-9312345678
                    </a>
                </div>
            </div>
        </div>
    
        <div class="modal-new modal4  ">
            <div class="top-header">
                <ul class="mobile_nav_menu">
                    <li><a href="javascript:void(0);">DISCOVER</a></li>
                    <li><a href="javascript:void(0);">BEYOND LEARNING</a></li>
                    <li><a href="javascript:void(0);">BOARDING</a></li>
                    <li><a href="javascript:void(0);">OUR FACILITIES</a></li>
                    <li><a href="javascript:void(0);">STUDENT LIFE</a></li>
    
                </ul>
            </div>
            <div class="modal2nd_inner-sec">
                <ul class="mobile_nav_menu">
                    <li><a href="javascript:void(0);">FAQs</a></li>
                    <li><a href="javascript:void(0);">Happenings</a></li>
                    <li><a href="javascript:void(0);">Testimonials</a></li>
                    <li><a href="javascript:void(0);">Blog</a></li>
                    <li><a href="javascript:void(0);">Harrow Family of Schools</a></li>
                    <li><a href="javascript:void(0);">Careers </a></li>
                    <li><a href="javascript:void(0);">Fee Payment</a></li>
                    <li><a href="javascript:void(0);">Login</a></li>
    
                </ul>
            </div>
        </div>
    
    
        <div class="tab-nav mobile-nav">
            <div class="tab nav-item modal1">
                <img src="../project-assets/images/icons/learning-icon-active.svg" alt="" class="before-active_icon">
                <img src="../project-assets/images/icons/learning-icon.svg" alt="" class="active_img">
                <span>Learning</span>
            </div>
    
            <div class="tab nav-item modal2">
                <img src="../project-assets/images/icons/admission-active.svg" alt="" class="before-active_icon">
                <img src="../project-assets/images/icons/admission-icon.svg" alt="" class="active_img">
                <span>Admissions</span>
            </div>
            <div class="tab nav-item modal3">
                <img src="../project-assets/images/icons/phone-icon.svg" alt="" class="before-active_icon">
                <img src="../project-assets/images/icons/phone-active.svg" alt="" class="active_img">
                <span>Contact</span>
            </div>
            <div class="tab nav-item modal4">
                <img src="../project-assets/images/icons/hamberger-icon.svg" alt="" class="before-active_icon">
                <img src="../project-assets/images/icons/hamberger-active.svg" alt="" class="active_img">
                <span>Menu</span>
            </div>
    
        </div>
    </div>

    <!-- Include section-specific JavaScript -->
    @if($page->sections)
        @foreach($page->sections as $section)
            @if($section->javascript)
                <script>
                    {!! $section->javascript !!}
                </script>
            @endif
        @endforeach
    @endif

    <script src="../project-assets/js/bootstrap.bundle.min.js"></script>
    <script src="../project-assets/js/swiper-bundle.min.js"></script>
    <script src="../project-assets/js/SmoothScroll.min.js"></script>
    <script src="../project-assets/js/aos.js"></script>
    <script src="../project-assets/js/common.js"></script>
    <script src="../project-assets/js/inner.js"></script>
</body>

</html>